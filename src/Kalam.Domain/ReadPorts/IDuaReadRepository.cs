using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;

namespace Kalam.Domain.ReadPorts;

public record DuaCategoryDto(
    int Id,
    string Name,
    string Icon,
    int DuaCount
);

public record DuaDto(
    int Id,
    int CategoryId,
    string Title,
    string Arabic,
    string Latin,
    string Translation,
    string? Source,
    string? Benefits
);

public interface IDuaReadRepository
{
    Task<DuaCategoryDto[]> GetAllCategoriesAsync(CancellationToken ct = default);
    Task<DuaDto[]> GetByCategoryAsync(int categoryId, CancellationToken ct = default);
    Task<DuaDto[]> GetAllDuasAsync(CancellationToken ct = default);
    Task<DuaDto?> GetByIdAsync(int id, CancellationToken ct = default);
}
