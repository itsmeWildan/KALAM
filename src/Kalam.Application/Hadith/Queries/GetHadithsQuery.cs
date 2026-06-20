using System.Threading;
using System.Threading.Tasks;
using Kalam.Domain.ReadPorts;
using MediatR;

namespace Kalam.Application.Hadith.Queries.GetHadiths;

public record GetHadithsQuery(string BookId, int RangeStart = 1, int RangeEnd = 50) : IRequest<HadithCollectionResponseDto?>;

public sealed class GetHadithsQueryHandler(IHadithApiClient apiClient)
    : IRequestHandler<GetHadithsQuery, HadithCollectionResponseDto?>
{
    public Task<HadithCollectionResponseDto?> Handle(GetHadithsQuery request, CancellationToken ct)
    {
        return apiClient.GetHadithsAsync(request.BookId, request.RangeStart, request.RangeEnd, ct);
    }
}
