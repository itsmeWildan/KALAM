using Kalam.Domain.ReadPorts;
using MediatR;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace Kalam.Application.Quran.Queries.GetSurahs;

public sealed class GetSurahsQueryHandler(IQuranReadRepository quranReadRepository) 
    : IRequestHandler<GetSurahsQuery, IReadOnlyList<SurahListItemDto>>
{
    public async Task<IReadOnlyList<SurahListItemDto>> Handle(GetSurahsQuery request, CancellationToken cancellationToken)
    {
        var surahs = await quranReadRepository.GetSurahListAsync(cancellationToken);
        
        return surahs;
    }
}
