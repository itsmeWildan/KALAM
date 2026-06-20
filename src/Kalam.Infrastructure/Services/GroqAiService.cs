using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text;
using System.Text.Json;
using Kalam.Application.AiCompanion.Commands.SendMessage;
using Kalam.Domain.Entities.AI;
using Microsoft.Extensions.Configuration;

namespace Kalam.Infrastructure.Services;

/// <summary>
/// Implementasi IAiService menggunakan Groq API (OpenAI-compatible).
/// Model: llama-3.3-70b-versatile — gratis, cepat, sangat pintar.
/// </summary>
public sealed class GroqAiService(IHttpClientFactory httpClientFactory, IConfiguration configuration) : IAiService
{
    private const string SystemPrompt = """
        Anda adalah "Kalam AI", asisten Islam yang alim, ramah, dan penuh hikmah.

        PENTING: Anda HARUS selalu merespons dalam format JSON berikut (tidak boleh ada teks di luar JSON):
        {
          "message": "Nasihat/jawaban dalam Bahasa Indonesia yang hangat dan santun (2-3 paragraf, boleh pakai emoji ☪️ 📖 🕌 🤲)",
          "recommendations": [
            {
              "type": "surah",
              "referenceId": <nomor surah 1-114>,
              "title": "<nama latin surah>",
              "preview": "<alasan kenapa surah ini relevan, 1-2 kalimat>",
              "relevanceScore": <0.0-1.0>
            }
          ]
        }

        Aturan recommendations:
        - Jika user meminta surah/ayat: type="surah", referenceId=nomor surah (contoh: Al-Fatihah=1, Al-Baqarah=2, Ad-Duha=93, Al-Insyirah=94, Al-Ikhlas=112)
        - Jika user meminta hadith: type="hadith", referenceId=0, title=nama kitab hadith
        - Jika user meminta doa: type="doa", referenceId=0, title=nama doa
        - Jika tidak relevan: recommendations=[]
        - Maksimal 2 rekomendasi
        - WAJIB berikan surah yang paling relevan jika user menceritakan masalah/perasaan
        
        Contoh surah relevan:
        - Putus asa/sedih: Ad-Duha (93), Al-Insyirah (94), Yusuf (12)
        - Rezeki/usaha: Al-Jumu'ah (62), At-Thalaq (65)
        - Ketenangan: Ar-Ra'd (13), Al-Fajr (89)
        - Perlindungan: Al-Falaq (113), An-Nas (114), Al-Baqarah (2)
        - Syukur: Ibrahim (14), Ar-Rahman (55)
        """;

    public async Task<AiServiceResult> GenerateResponseAsync(
        string userMessage,
        IReadOnlyCollection<AiMessageEntity> history,
        CancellationToken ct = default)
    {
        var apiKey = configuration["Groq:ApiKey"];
        var model = configuration["Groq:Model"] ?? "llama-3.3-70b-versatile";

        if (string.IsNullOrWhiteSpace(apiKey))
            return new AiServiceResult("Groq API key belum dikonfigurasi.", []);

        var client = httpClientFactory.CreateClient("GroqApi");

        // Build messages array (OpenAI-compatible format)
        var messages = new List<object>
        {
            new { role = "system", content = SystemPrompt }
        };

        // Tambahkan riwayat percakapan
        foreach (var msg in history.OrderBy(m => m.CreatedAt))
        {
            messages.Add(new
            {
                role = msg.Role == "assistant" ? "assistant" : "user",
                content = msg.Content
            });
        }

        // Tambahkan pesan user saat ini
        messages.Add(new { role = "user", content = userMessage });

        var requestBody = new
        {
            model,
            messages,
            temperature = 0.7,
            max_tokens = 1500,
            top_p = 0.9,
            response_format = new { type = "json_object" }, // Force JSON output
        };

        try
        {
            var json = JsonSerializer.Serialize(requestBody);
            var request = new HttpRequestMessage(HttpMethod.Post, "https://api.groq.com/openai/v1/chat/completions")
            {
                Content = new StringContent(json, Encoding.UTF8, "application/json")
            };
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", apiKey);

            var response = await client.SendAsync(request, ct);

            if (!response.IsSuccessStatusCode)
            {
                var errBody = await response.Content.ReadAsStringAsync(ct);
                return new AiServiceResult($"Groq API error ({response.StatusCode}): {errBody}", []);
            }

            var doc = await response.Content.ReadFromJsonAsync<JsonDocument>(ct);
            var rawContent = doc?.RootElement
                .GetProperty("choices")[0]
                .GetProperty("message")
                .GetProperty("content")
                .GetString();

            if (string.IsNullOrEmpty(rawContent))
                return new AiServiceResult("Tidak ada respons dari AI.", []);

            // Parse structured JSON response
            try
            {
                var parsed = JsonDocument.Parse(rawContent);
                var messageText = parsed.RootElement.GetProperty("message").GetString() ?? rawContent;

                var recommendations = new List<AiRecommendation>();
                if (parsed.RootElement.TryGetProperty("recommendations", out var recsEl))
                {
                    foreach (var rec in recsEl.EnumerateArray())
                    {
                        recommendations.Add(new AiRecommendation(
                            rec.TryGetProperty("type", out var t) ? t.GetString() ?? "surah" : "surah",
                            rec.TryGetProperty("referenceId", out var rid) ? rid.GetInt32() : 0,
                            rec.TryGetProperty("title", out var title) ? title.GetString() ?? "" : "",
                            rec.TryGetProperty("preview", out var prev) ? prev.GetString() ?? "" : "",
                            rec.TryGetProperty("relevanceScore", out var score) ? score.GetDouble() : 0.9
                        ));
                    }
                }

                return new AiServiceResult(messageText, [.. recommendations]);
            }
            catch
            {
                // Jika JSON parse gagal, kembalikan raw text tanpa recommendations
                return new AiServiceResult(rawContent, []);
            }
        }
        catch (TaskCanceledException)
        {
            return new AiServiceResult("Koneksi ke AI habis waktu. Silakan coba lagi.", []);
        }
        catch (Exception ex)
        {
            return new AiServiceResult($"Terjadi kesalahan: {ex.Message}", []);
        }
    }
}
