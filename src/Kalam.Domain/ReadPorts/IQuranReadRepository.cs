namespace Kalam.Domain.ReadPorts;
public interface IQuranReadRepository
{
    Task<SurahListItemDto[]> GetSurahListAsync(CancellationToken ct = default);
    Task<SurahDetailDto?> GetSurahDetailAsync(int surahNumber, CancellationToken ct = default);
    Task<AyahSearchResultDto[]> SearchAyahsByTranslationAsync(string query, int page, int pageSize, CancellationToken ct = default);
    Task<AyahsByJuzDto> GetAyahsByJuzAsync(int juzNumber, CancellationToken ct = default);
}

public record SurahListItemDto(
    int Id, int Number, string NameArabic, string NameLatin,
    string NameTranslation, string RevelationType, int AyahCount, int JuzStart);

public record SurahDetailDto(
    int Id, int Number, string NameArabic, string NameLatin,
    string NameTranslation, string RevelationType, int AyahCount,
    AyahDto[] Ayahs);

public record AyahDto(
    int Id, int Number, int NumberInQuran, int JuzNumber, int PageNumber,
    string TextArabic, string TextLatin, string TranslationId, string? TextTajweed, string? AudioUrl);

public record AyahSearchResultDto(
    int AyahId, int SurahNumber, string SurahNameLatin, int AyahNumber,
    string TextArabic, string TranslationId, string Snippet);

public record AyahsByJuzDto(int JuzNumber, AyahDto[] Ayahs);
