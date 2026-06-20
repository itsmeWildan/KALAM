using System.Collections.Generic;
using Kalam.Domain.ReadPorts;
using MediatR;

namespace Kalam.Application.Dua.Queries.GetAllDuas;

public record GetAllDuasQuery : IRequest<DuaDto[]>;

public sealed class GetAllDuasQueryHandler(IDuaReadRepository repository)
    : IRequestHandler<GetAllDuasQuery, DuaDto[]>
{
    public async Task<DuaDto[]> Handle(GetAllDuasQuery request, CancellationToken ct)
    {
        return await repository.GetAllDuasAsync(ct);
    }
}
