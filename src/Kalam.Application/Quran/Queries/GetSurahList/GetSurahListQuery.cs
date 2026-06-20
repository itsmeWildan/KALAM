using Kalam.Domain.ReadPorts;
using MediatR;

namespace Kalam.Application.Quran.Queries.GetSurahList;

public record GetSurahListQuery : IRequest<SurahListItemDto[]>;

public sealed class GetSurahListHandler(IQuranReadRepository repository)
    : IRequestHandler<GetSurahListQuery, SurahListItemDto[]>
{
    public Task<SurahListItemDto[]> Handle(GetSurahListQuery request, CancellationToken ct)
        => repository.GetSurahListAsync(ct);
}
