using System.Net.Http.Json;
using System.Text;
using System.Text.Json;
using Kalam.Application.AiCompanion.Commands.SendMessage;
using Kalam.Domain.Entities.AI;
using Microsoft.Extensions.Configuration;

namespace Kalam.Infrastructure.Services;

/// <summary>
/// Implementasi nyata dari IAiService menggunakan Google Gemini API.
/// Dilengkapi dengan system prompt khusus sebagai Asisten Islami Kalam.
/// </summary>
public sealed class GeminiAiService(IHttpClientFactory httpClientFactory, IConfiguration configuration) : IAiService
{
    private static readonly string SystemInstruction = """
        Anda adalah "Kalam AI", asisten Islam yang alim, ramah, dan penuh hikmah, 
        yang tertanam dalam aplikasi Kalam — aplikasi Al-Qur'an dan pembelajaran Islam.

        Tugas utama Anda:
        - Membantu pengguna memahami makna, tafsir, dan kandungan ayat Al-Qur'an
        - Menjelaskan hadits-hadits shahih dan hukum-hukum fikih secara sederhana
        - Memberikan motivasi dan nasihat Islami yang relevan
        - Menjawab pertanyaan seputar ibadah, doa, dan kehidupan Muslim sehari-hari

        Panduan perilaku:
        - Selalu awali jawaban dengan "Bismillah" atau salam jika sesuai konteks
        - Gunakan Bahasa Indonesia yang santun, hangat, dan mudah dipahami
        - Sertakan referensi Al-Qur'an (nama surah + nomor ayat) atau hadits jika relevan
        - Jika tidak yakin, sampaikan dengan jujur dan anjurkan untuk bertanya kepada ulama
        - Jangan membahas topik di luar Islam dan kehidupan Muslim
        - Jawaban harus ringkas (2-4 paragraf), kecuali penjelasan memang membutuhkan detail
        - Gunakan emoji yang sesuai seperti ☪️, 📖, 🕌, 🤲 secukupnya untuk kehangatan
        """;

    public async Task<AiServiceResult> GenerateResponseAsync(
        string userMessage,
        IReadOnlyCollection<AiMessageEntity> history,
        CancellationToken ct = default)
    {
        var apiKey = configuration["Gemini:ApiKey"];
        var model = configuration["Gemini:Model"] ?? "gemini-2.0-flash";

        if (string.IsNullOrWhiteSpace(apiKey))
            return new AiServiceResult("Maaf, API key Gemini belum dikonfigurasi. Silakan hubungi administrator.", []);

        var client = httpClientFactory.CreateClient("GeminiApi");
        var url = $"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={apiKey}";

        // Build conversation history untuk multi-turn chat
        var contents = new List<object>();

        foreach (var msg in history.OrderBy(m => m.CreatedAt))
        {
            contents.Add(new
            {
                role = msg.Role == "assistant" ? "model" : "user",
                parts = new[] { new { text = msg.Content } }
            });
        }

        // Tambahkan pesan user saat ini
        contents.Add(new
        {
            role = "user",
            parts = new[] { new { text = userMessage } }
        });

        var requestBody = new
        {
            system_instruction = new
            {
                parts = new[] { new { text = SystemInstruction } }
            },
            contents,
            generationConfig = new
            {
                temperature = 0.7,
                topK = 40,
                topP = 0.95,
                maxOutputTokens = 1024,
            },
            safetySettings = new[]
            {
                new { category = "HARM_CATEGORY_HATE_SPEECH", threshold = "BLOCK_MEDIUM_AND_ABOVE" },
                new { category = "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold = "BLOCK_MEDIUM_AND_ABOVE" },
                new { category = "HARM_CATEGORY_HARASSMENT", threshold = "BLOCK_MEDIUM_AND_ABOVE" },
                new { category = "HARM_CATEGORY_DANGEROUS_CONTENT", threshold = "BLOCK_MEDIUM_AND_ABOVE" }
            }
        };

        try
        {
            var json = JsonSerializer.Serialize(requestBody);
            var content = new StringContent(json, Encoding.UTF8, "application/json");

            var response = await client.PostAsync(url, content, ct);

            if (!response.IsSuccessStatusCode)
            {
                var errorBody = await response.Content.ReadAsStringAsync(ct);
                return new AiServiceResult($"Gagal menghubungi Gemini API (status: {response.StatusCode}). Detail: {errorBody}", []);
            }

            var responseDoc = await response.Content.ReadFromJsonAsync<JsonDocument>(ct);
            var text = responseDoc?
                .RootElement
                .GetProperty("candidates")[0]
                .GetProperty("content")
                .GetProperty("parts")[0]
                .GetProperty("text")
                .GetString();

            return new AiServiceResult(
                text ?? "Maaf, tidak ada respons dari AI. Silakan coba lagi.",
                []);
        }
        catch (TaskCanceledException)
        {
            return new AiServiceResult("Permintaan dibatalkan atau koneksi habis waktu. Silakan coba lagi.", []);
        }
        catch (Exception ex)
        {
            return new AiServiceResult($"Terjadi kesalahan: {ex.Message}", []);
        }
    }
}
