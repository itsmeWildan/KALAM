using Kalam.Domain.Entities.Dua;
namespace Kalam.Domain.Ports;
public interface IDuaRepository
{
    Task<List<DuaCategoryEntity>> GetAllCategoriesAsync(CancellationToken ct = default);
    Task<List<DuaEntity>> GetByCategoryAsync(int categoryId, CancellationToken ct = default);
    Task<DuaEntity?> GetByIdAsync(int id, CancellationToken ct = default);
    Task AddCategoryAsync(DuaCategoryEntity category, CancellationToken ct = default);
    Task AddDuaAsync(DuaEntity dua, CancellationToken ct = default);
    Task<bool> HasDataAsync(CancellationToken ct = default);
}
