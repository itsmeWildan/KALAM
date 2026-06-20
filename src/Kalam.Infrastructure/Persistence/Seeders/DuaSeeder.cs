using Kalam.Domain.Entities.Dua;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using System.Collections.Generic;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;

namespace Kalam.Infrastructure.Persistence.Seeders;

public sealed class DuaSeeder(KalamDbContext dbContext, ILogger<DuaSeeder> logger)
{
    public async Task SeedAsync(CancellationToken ct = default)
    {
        if (await dbContext.DuaCategories.AnyAsync(ct))
        {
            logger.LogInformation("Dua data already seeded.");
            return;
        }

        logger.LogInformation("Starting Dua Data Seeding...");

        var category = DuaCategoryEntity.Create("Doa Harian", "sun");
        await dbContext.DuaCategories.AddAsync(category, ct);
        await dbContext.SaveChangesAsync(ct); // Save to get the ID

        // Provide some default Duas as JSON string
        string json = @"
        [
            {
                ""title"": ""Doa Sebelum Makan"",
                ""arabic"": ""اللَّهُمَّ بَارِكْ لَناَ فِيمَا رَزَقْتَنا وَقِنَا عَذَابَ النَّارِ"",
                ""latin"": ""Allahumma baarik llanaa fiima razaqtanaa waqinaa adzaa ban-naar"",
                ""translation"": ""Ya Allah, berkahilah kami dalam rezeki yang telah Engkau berikan kepada kami dan peliharalah kami dari siksa api neraka"",
                ""source"": ""HR. Ibnu Sunni""
            },
            {
                ""title"": ""Doa Sesudah Makan"",
                ""arabic"": ""الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ"",
                ""latin"": ""Alhamdu lillaahil ladzii ath'amanaa wa saqaanaa wa ja'alanaa muslimiin"",
                ""translation"": ""Segala puji bagi Allah yang telah memberi kami makan dan minum serta menjadikan kami termasuk golongan orang muslim."",
                ""source"": ""HR. Ahmad, Abu Dawud, Tirmidzi""
            },
            {
                ""title"": ""Doa Sebelum Tidur"",
                ""arabic"": ""بِاسْمِكَ اللَّهُمَّ أَحْيَا وَبِاسْمِكَ أَمُوتُ"",
                ""latin"": ""Bismikallaahumma ahyaa wa bismika amuut"",
                ""translation"": ""Dengan menyebut nama-Mu, Ya Allah, aku hidup dan dengan menyebut nama-Mu aku mati"",
                ""source"": ""HR. Bukhari & Muslim""
            },
            {
                ""title"": ""Doa Bangun Tidur"",
                ""arabic"": ""الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ"",
                ""latin"": ""Alhamdu lillaahil ladzii ahyaanaa ba'da maa amaatanaa wa ilaihin nusyuur"",
                ""translation"": ""Segala puji bagi Allah yang menghidupkan kami kembali setelah mematikan kami dan kepada-Nya kami akan dibangkitkan."",
                ""source"": ""HR. Bukhari""
            }
        ]";

        var duaList = JsonSerializer.Deserialize<List<DuaSeedModel>>(json, new JsonSerializerOptions { PropertyNameCaseInsensitive = true });
        
        var entities = new List<DuaEntity>();
        foreach(var d in duaList!)
        {
            entities.Add(DuaEntity.Create(category.Id, d.Title, d.Arabic, d.Latin, d.Translation, d.Source, null));
        }

        await dbContext.Duas.AddRangeAsync(entities, ct);
        await dbContext.SaveChangesAsync(ct);

        logger.LogInformation("Successfully seeded {Count} Duas.", entities.Count);
    }

    private class DuaSeedModel
    {
        public string Title { get; set; } = "";
        public string Arabic { get; set; } = "";
        public string Latin { get; set; } = "";
        public string Translation { get; set; } = "";
        public string Source { get; set; } = "";
    }
}
