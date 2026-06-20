using Microsoft.EntityFrameworkCore;
using Kalam.Domain.Entities.Quran;
using Kalam.Domain.Ports;
using Kalam.Domain.ReadPorts;

namespace Kalam.Infrastructure.Persistence.Repositories;

// ── Write Repository (implements Domain Port) ─────────────────────────────────
public sealed class QuranRepository(KalamDbContext context) : IQuranRepository
{
    public Task<SurahEntity?> GetSurahByNumberAsync(int number, CancellationToken ct = default)
        => context.Surahs.FirstOrDefaultAsync(s => s.Number == number, ct);

    public Task<List<SurahEntity>> GetAllSurahsAsync(CancellationToken ct = default)
        => context.Surahs.OrderBy(s => s.Number).ToListAsync(ct);

    public Task<List<AyahEntity>> GetAyahsBySurahAsync(int surahId, CancellationToken ct = default)
        => context.Ayahs.Where(a => a.SurahId == surahId).OrderBy(a => a.Number).ToListAsync(ct);

    public Task<List<AyahEntity>> GetAyahsByJuzAsync(int juzNumber, CancellationToken ct = default)
        => context.Ayahs.Where(a => a.JuzNumber == juzNumber).OrderBy(a => a.NumberInQuran).ToListAsync(ct);

    public async Task AddSurahAsync(SurahEntity surah, CancellationToken ct = default)
        => await context.Surahs.AddAsync(surah, ct);

    public async Task AddAyahRangeAsync(IEnumerable<AyahEntity> ayahs, CancellationToken ct = default)
        => await context.Ayahs.AddRangeAsync(ayahs, ct);

    public Task<bool> HasDataAsync(CancellationToken ct = default)
        => context.Surahs.AnyAsync(ct);
}

// ── Read Repository (implements ReadPort — CQRS Read side) ────────────────────
public sealed class QuranReadRepository(KalamDbContext context) : IQuranReadRepository
{
    public async Task<SurahListItemDto[]> GetSurahListAsync(CancellationToken ct = default)
    {
        return await context.Surahs
            .OrderBy(s => s.Number)
            .Select(s => new SurahListItemDto(
                s.Id, s.Number, s.NameArabic, s.NameLatin,
                s.NameTranslation, s.RevelationType, s.AyahCount, s.JuzStart))
            .ToArrayAsync(ct);
    }

    public async Task<SurahDetailDto?> GetSurahDetailAsync(int surahNumber, CancellationToken ct = default)
    {
        var surah = await context.Surahs
            .FirstOrDefaultAsync(s => s.Number == surahNumber, ct);

        if (surah is null) return null;

        var ayahs = await context.Ayahs
            .Where(a => a.SurahId == surah.Id)
            .OrderBy(a => a.Number)
            .Select(a => new AyahDto(
                a.Id, a.Number, a.NumberInQuran, a.JuzNumber, a.PageNumber,
                a.TextArabic, a.TextLatin, a.TranslationId, a.TextTajweed, a.AudioUrl))
            .ToArrayAsync(ct);

        return new SurahDetailDto(
            surah.Id, surah.Number, surah.NameArabic, surah.NameLatin,
            surah.NameTranslation, surah.RevelationType, surah.AyahCount, ayahs);
    }

    public async Task<AyahSearchResultDto[]> SearchAyahsByTranslationAsync(
        string query, int page, int pageSize, CancellationToken ct = default)
    {
        var lowerQuery = query.ToLower();

        // Fetch data first, then do client-side truncation (range not supported in EF expression trees)
        var raw = await context.Ayahs
            .Where(a => a.TranslationId.ToLower().Contains(lowerQuery))
            .OrderBy(a => a.NumberInQuran)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Join(context.Surahs,
                a => a.SurahId,
                s => s.Id,
                (a, s) => new
                {
                    a.Id, SurahNumber = s.Number, s.NameLatin,
                    AyahNumber = a.Number, a.TextArabic, a.TranslationId
                })
            .ToListAsync(ct);

        return raw.Select(r => new AyahSearchResultDto(
            r.Id, r.SurahNumber, r.NameLatin, r.AyahNumber,
            r.TextArabic, r.TranslationId,
            r.TranslationId.Length > 150
                ? r.TranslationId[..150] + "..."
                : r.TranslationId))
            .ToArray();
    }

    public async Task<AyahsByJuzDto> GetAyahsByJuzAsync(int juzNumber, CancellationToken ct = default)
    {
        var ayahs = await context.Ayahs
            .Where(a => a.JuzNumber == juzNumber)
            .OrderBy(a => a.NumberInQuran)
            .Select(a => new AyahDto(
                a.Id, a.Number, a.NumberInQuran, a.JuzNumber, a.PageNumber,
                a.TextArabic, a.TextLatin, a.TranslationId, a.TextTajweed, a.AudioUrl))
            .ToArrayAsync(ct);

        return new AyahsByJuzDto(juzNumber, ayahs);
    }
}
