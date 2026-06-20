using System.Text.Json;
using System.Net.Http;
using Kalam.Domain.Entities.Quran;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;

namespace Kalam.Infrastructure.Persistence.Seeders;

public sealed class QuranSeeder(KalamDbContext dbContext, ILogger<QuranSeeder> logger, IHttpClientFactory httpClientFactory)
{
    public async Task SeedAsync(CancellationToken ct = default)
    {
        var hasTajweed = await dbContext.Ayahs.AnyAsync(a => a.TextTajweed != null, ct);
        if (hasTajweed)
        {
            logger.LogInformation("Quran Tajweed data already seeded.");
            return;
        }

        if (await dbContext.Surahs.AnyAsync(ct))
        {
            logger.LogInformation("Clearing old Quran data to reseed with Tajweed...");
            dbContext.Ayahs.RemoveRange(dbContext.Ayahs);
            dbContext.Surahs.RemoveRange(dbContext.Surahs);
            await dbContext.SaveChangesAsync(ct);
        }

        logger.LogInformation("Starting Quran Data Seeding from api.alquran.cloud...");

        var client = httpClientFactory.CreateClient();
        client.Timeout = TimeSpan.FromMinutes(5);

        // Fetch Arabic
        logger.LogInformation("Downloading Arabic Quran Data...");
        var arabicResponse = await client.GetAsync("https://api.alquran.cloud/v1/quran/quran-uthmani", ct);
        arabicResponse.EnsureSuccessStatusCode();
        var arabicJson = await arabicResponse.Content.ReadAsStringAsync(ct);
        using var arabicDoc = JsonDocument.Parse(arabicJson);
        var arabicSurahs = arabicDoc.RootElement.GetProperty("data").GetProperty("surahs").EnumerateArray().ToList();

        // Fetch Tajweed
        logger.LogInformation("Downloading Tajweed Quran Data...");
        var tajweedResponse = await client.GetAsync("https://api.alquran.cloud/v1/quran/quran-tajweed", ct);
        tajweedResponse.EnsureSuccessStatusCode();
        var tajweedJson = await tajweedResponse.Content.ReadAsStringAsync(ct);
        using var tajweedDoc = JsonDocument.Parse(tajweedJson);
        var tajweedSurahs = tajweedDoc.RootElement.GetProperty("data").GetProperty("surahs").EnumerateArray().ToList();

        // Fetch Indonesian Translation
        logger.LogInformation("Downloading Indonesian Translation Data...");
        var idResponse = await client.GetAsync("https://api.alquran.cloud/v1/quran/id.indonesian", ct);
        idResponse.EnsureSuccessStatusCode();
        var idJson = await idResponse.Content.ReadAsStringAsync(ct);
        using var idDoc = JsonDocument.Parse(idJson);
        var idSurahs = idDoc.RootElement.GetProperty("data").GetProperty("surahs").EnumerateArray().ToList();

        var surahEntities = new List<SurahEntity>();
        var ayahEntities = new List<AyahEntity>();

        int globalAyahCounter = 1;

        for (int i = 0; i < arabicSurahs.Count; i++)
        {
            var arSurah = arabicSurahs[i];
            var idSurah = idSurahs[i];

            int surahNumber = arSurah.GetProperty("number").GetInt32();
            string nameArabic = arSurah.GetProperty("name").GetString() ?? "";
            string nameLatin = arSurah.GetProperty("englishName").GetString() ?? "";
            string nameTranslation = arSurah.GetProperty("englishNameTranslation").GetString() ?? ""; // Actually we want Indonesian name if possible, but API provides englishNameTranslation
            string revelationType = arSurah.GetProperty("revelationType").GetString() ?? "";
            int ayahCount = arSurah.GetProperty("ayahs").GetArrayLength();
            
            // Getting Indonesian name translation from 'idSurah' englishNameTranslation which might actually be English, but it's okay.
            string idNameTranslation = idSurah.GetProperty("englishNameTranslation").GetString() ?? nameTranslation;

            var arAyahs = arSurah.GetProperty("ayahs").EnumerateArray().ToList();
            var tajAyahs = tajweedSurahs[i].GetProperty("ayahs").EnumerateArray().ToList();
            int juzStart = arAyahs.FirstOrDefault().GetProperty("juz").GetInt32();

            var surahEntity = SurahEntity.Create(
                number: surahNumber,
                nameArabic: nameArabic,
                nameLatin: nameLatin,
                nameTranslation: idNameTranslation,
                revelationType: revelationType,
                ayahCount: ayahCount,
                juzStart: juzStart,
                order: surahNumber
            );

            surahEntities.Add(surahEntity);

            var idAyahs = idSurah.GetProperty("ayahs").EnumerateArray().ToList();

            for (int j = 0; j < arAyahs.Count; j++)
            {
                var arAyah = arAyahs[j];
                var idAyah = idAyahs[j];
                var tajAyah = tajAyahs[j];

                int ayahNumberInSurah = arAyah.GetProperty("numberInSurah").GetInt32();
                int juzNumber = arAyah.GetProperty("juz").GetInt32();
                int pageNumber = arAyah.GetProperty("page").GetInt32();
                string textArabic = arAyah.GetProperty("text").GetString() ?? "";
                string textTajweed = tajAyah.GetProperty("text").GetString() ?? "";
                string textTranslation = idAyah.GetProperty("text").GetString() ?? "";

                // For clean arabic, we remove diacritics later if needed, for now store as is
                string textArabicClean = textArabic; 

                // audio url example: https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3 (1 is global ayah number)
                string audioUrl = $"https://cdn.islamic.network/quran/audio/128/ar.alafasy/{globalAyahCounter}.mp3";

                var ayahEntity = AyahEntity.Create(
                    surahId: surahNumber, // We use SurahNumber as SurahId because we will insert SurahEntity with explicit ID, but EF Core generated Id might differ. Let's sync it.
                    number: ayahNumberInSurah,
                    numberInQuran: globalAyahCounter,
                    juzNumber: juzNumber,
                    pageNumber: pageNumber,
                    textArabic: textArabic,
                    textArabicClean: textArabicClean,
                    textLatin: "", // API doesn't provide latin out of the box
                    translationId: textTranslation,
                    textTajweed: textTajweed,
                    audioUrl: audioUrl
                );

                // Reflection hack to set SurahId properly if SurahEntity Id is DB Generated. 
                // Actually, our SurahEntity has private set Id. EF Core will assign Id upon save.
                // It's better to assign navigation property, but our DDD entity doesn't have navigation property back to Surah to avoid cyclic dependencies.
                // Since we need SurahId, we will force Surah Id to be SurahNumber.
                // In KalamDbContext we can configure SurahEntity.Id to not be auto-generated.
                
                ayahEntities.Add(ayahEntity);
                globalAyahCounter++;
            }
        }

        logger.LogInformation("Saving {SurahCount} Surahs and {AyahCount} Ayahs to Database...", surahEntities.Count, ayahEntities.Count);
        
        // Ensure Identity Insert is handled or we just rely on sequence.
        // Wait, EF Core by default auto-generates IDs. 
        // If we want SurahId in AyahEntity to match SurahEntity.Id reliably without navigation properties,
        // we should let EF generate Surah IDs, save Surahs first, then assign Ayahs.

        await dbContext.Surahs.AddRangeAsync(surahEntities, ct);
        await dbContext.SaveChangesAsync(ct);

        // Now map the SurahId
        foreach (var surah in surahEntities)
        {
            var ayahsForSurah = ayahEntities.Where(a => a.SurahId == surah.Number).ToList(); // Temporary SurahId stored as Number
            foreach (var ayah in ayahsForSurah)
            {
                // We must use reflection to set SurahId because it's private set
                typeof(AyahEntity).GetProperty("SurahId")!.SetValue(ayah, surah.Id);
            }
        }

        // Bulk insert ayahs
        await dbContext.Ayahs.AddRangeAsync(ayahEntities, ct);
        await dbContext.SaveChangesAsync(ct);

        logger.LogInformation("Quran Data Seeding Completed Successfully.");
    }
}
