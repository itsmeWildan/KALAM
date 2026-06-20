using Kalam.Domain.ReadPorts;
using MediatR;

namespace Kalam.Application.Dua.Queries.GetDuaByCategory;

public record GetDuaCategoriesQuery : IRequest<DuaCategoryDto[]>;

public sealed class GetDuaCategoriesHandler(IDuaReadRepository repository)
    : IRequestHandler<GetDuaCategoriesQuery, DuaCategoryDto[]>
{
    public Task<DuaCategoryDto[]> Handle(GetDuaCategoriesQuery request, CancellationToken ct)
        => repository.GetAllCategoriesAsync(ct);
}

// ─────────────────────────────────────────────────────────────

public record GetDuaByCategoryQuery(int CategoryId) : IRequest<DuaDto[]>;

public sealed class GetDuaByCategoryHandler(IDuaReadRepository repository)
    : IRequestHandler<GetDuaByCategoryQuery, DuaDto[]>
{
    public Task<DuaDto[]> Handle(GetDuaByCategoryQuery request, CancellationToken ct)
        => repository.GetByCategoryAsync(request.CategoryId, ct);
}

// ─────────────────────────────────────────────────────────────

public record GetDuaDetailQuery(int DuaId) : IRequest<DuaDto?>;

public sealed class GetDuaDetailHandler(IDuaReadRepository repository)
    : IRequestHandler<GetDuaDetailQuery, DuaDto?>
{
    public Task<DuaDto?> Handle(GetDuaDetailQuery request, CancellationToken ct)
        => repository.GetByIdAsync(request.DuaId, ct);
}
