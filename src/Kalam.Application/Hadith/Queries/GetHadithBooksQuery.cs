using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using Kalam.Domain.ReadPorts;
using MediatR;

namespace Kalam.Application.Hadith.Queries.GetHadithBooks;

public record GetHadithBooksQuery : IRequest<IReadOnlyList<HadithBookDto>>;

public sealed class GetHadithBooksQueryHandler(IHadithApiClient apiClient)
    : IRequestHandler<GetHadithBooksQuery, IReadOnlyList<HadithBookDto>>
{
    public Task<IReadOnlyList<HadithBookDto>> Handle(GetHadithBooksQuery request, CancellationToken ct)
    {
        return apiClient.GetBooksAsync(ct);
    }
}
