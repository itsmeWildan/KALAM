using Kalam.Domain.Entities.Quran;
namespace Kalam.Domain.Ports;
public interface IQuranRepository
{
    Task<SurahEntity?> GetSurahByNumberAsync(int number, CancellationToken ct = default);
    Task<List<SurahEntity>> GetAllSurahsAsync(CancellationToken ct = default);
    Task<List<AyahEntity>> GetAyahsBySurahAsync(int surahId, CancellationToken ct = default);
    Task<List<AyahEntity>> GetAyahsByJuzAsync(int juzNumber, CancellationToken ct = default);
    Task AddSurahAsync(SurahEntity surah, CancellationToken ct = default);
    Task AddAyahRangeAsync(IEnumerable<AyahEntity> ayahs, CancellationToken ct = default);
    Task<bool> HasDataAsync(CancellationToken ct = default);
}
