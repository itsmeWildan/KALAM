using Kalam.Domain.ReadPorts;
using MediatR;

namespace Kalam.Application.Quran.Queries.GetSurahDetail;

public record GetSurahDetailQuery(int SurahNumber) : IRequest<SurahDetailDto?>;

public sealed class GetSurahDetailHandler(IQuranReadRepository repository)
    : IRequestHandler<GetSurahDetailQuery, SurahDetailDto?>
{
    public Task<SurahDetailDto?> Handle(GetSurahDetailQuery request, CancellationToken ct)
        => repository.GetSurahDetailAsync(request.SurahNumber, ct);
}
