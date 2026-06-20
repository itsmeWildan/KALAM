using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;

namespace Kalam.Domain.ReadPorts;

public record HadithBookDto(
    string Name,
    string Id,
    int Available
);

public record HadithDto(
    int Number,
    string Arab,
    string Id
);

public record HadithCollectionResponseDto(
    string Name,
    string Id,
    int Available,
    int Requested,
    IReadOnlyList<HadithDto> Hadiths
);

public interface IHadithApiClient
{
    Task<IReadOnlyList<HadithBookDto>> GetBooksAsync(CancellationToken ct = default);
    Task<HadithCollectionResponseDto?> GetHadithsAsync(string bookId, int rangeStart, int rangeEnd, CancellationToken ct = default);
}
