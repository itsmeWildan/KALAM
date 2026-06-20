using Kalam.Domain.ReadPorts;
using MediatR;

namespace Kalam.Application.Quran.Queries.SearchAyah;

public record SearchAyahQuery(string Query, int Page = 1, int PageSize = 20)
    : IRequest<AyahSearchResultDto[]>;

public sealed class SearchAyahHandler(IQuranReadRepository repository)
    : IRequestHandler<SearchAyahQuery, AyahSearchResultDto[]>
{
    public Task<AyahSearchResultDto[]> Handle(SearchAyahQuery request, CancellationToken ct)
        => repository.SearchAyahsByTranslationAsync(request.Query, request.Page, request.PageSize, ct);
}
