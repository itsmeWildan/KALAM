namespace Kalam.Domain.Entities.Quran;
public sealed class AyahEntity
{
    public int Id { get; private set; }
    public int SurahId { get; private set; }
    public int Number { get; private set; }       // nomor dalam surah
    public int NumberInQuran { get; private set; } // nomor global 1-6236
    public int JuzNumber { get; private set; }
    public int PageNumber { get; private set; }
    public string TextArabic { get; private set; } = string.Empty;
    public string TextArabicClean { get; private set; } = string.Empty; // tanpa tanda baca
    public string TextLatin { get; private set; } = string.Empty;
    public string? TextTajweed { get; private set; }
    public string TranslationId { get; private set; } = string.Empty; // terjemahan Indonesia
    public string? AudioUrl { get; private set; }
    public DateTime CreatedAt { get; private set; }

    private AyahEntity() { }

    public static AyahEntity Create(
        int surahId, int number, int numberInQuran, int juzNumber,
        int pageNumber, string textArabic, string textArabicClean,
        string textLatin, string translationId, string? textTajweed = null, string? audioUrl = null)
    {
        return new AyahEntity
        {
            SurahId = surahId,
            Number = number,
            NumberInQuran = numberInQuran,
            JuzNumber = juzNumber,
            PageNumber = pageNumber,
            TextArabic = textArabic,
            TextArabicClean = textArabicClean,
            TextLatin = textLatin,
            TextTajweed = textTajweed,
            TranslationId = translationId,
            AudioUrl = audioUrl,
            CreatedAt = DateTime.UtcNow
        };
    }
}
