namespace Kalam.Domain.Entities.Quran;
public sealed class SurahEntity
{
    public int Id { get; private set; }
    public int Number { get; private set; }
    public string NameArabic { get; private set; } = string.Empty;
    public string NameLatin { get; private set; } = string.Empty;
    public string NameTranslation { get; private set; } = string.Empty;
    public string RevelationType { get; private set; } = string.Empty; // Makkiyah / Madaniyah
    public int AyahCount { get; private set; }
    public int JuzStart { get; private set; }
    public int Order { get; private set; }
    public DateTime CreatedAt { get; private set; }

    private SurahEntity() { } // EF Core

    public static SurahEntity Create(
        int number, string nameArabic, string nameLatin,
        string nameTranslation, string revelationType,
        int ayahCount, int juzStart, int order)
    {
        var surah = new SurahEntity
        {
            Number = number,
            NameArabic = nameArabic,
            NameLatin = nameLatin,
            NameTranslation = nameTranslation,
            RevelationType = revelationType,
            AyahCount = ayahCount,
            JuzStart = juzStart,
            Order = order,
            CreatedAt = DateTime.UtcNow
        };
        return surah;
    }
}
