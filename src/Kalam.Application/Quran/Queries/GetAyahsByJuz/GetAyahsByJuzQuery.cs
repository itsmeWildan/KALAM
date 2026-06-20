using Kalam.Domain.ReadPorts;
using MediatR;

namespace Kalam.Application.Quran.Queries.GetAyahsByJuz;

public record GetAyahsByJuzQuery(int JuzNumber) : IRequest<AyahsByJuzDto>;

public sealed class GetAyahsByJuzHandler(IQuranReadRepository repository)
    : IRequestHandler<GetAyahsByJuzQuery, AyahsByJuzDto>
{
    public Task<AyahsByJuzDto> Handle(GetAyahsByJuzQuery request, CancellationToken ct)
        => repository.GetAyahsByJuzAsync(request.JuzNumber, ct);
}
