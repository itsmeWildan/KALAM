using Microsoft.EntityFrameworkCore;
using Kalam.Domain.Entities.Dua;
using Kalam.Domain.Ports;
using Kalam.Domain.ReadPorts;

namespace Kalam.Infrastructure.Persistence.Repositories;

// ── Write Repository ──────────────────────────────────────────────────────────
public sealed class DuaRepository(KalamDbContext context) : IDuaRepository
{
    public Task<List<DuaCategoryEntity>> GetAllCategoriesAsync(CancellationToken ct = default)
        => context.DuaCategories.OrderBy(c => c.Name).ToListAsync(ct);

    public Task<List<DuaEntity>> GetByCategoryAsync(int categoryId, CancellationToken ct = default)
        => context.Duas.Where(d => d.CategoryId == categoryId).OrderBy(d => d.Id).ToListAsync(ct);

    public Task<DuaEntity?> GetByIdAsync(int id, CancellationToken ct = default)
        => context.Duas.FirstOrDefaultAsync(d => d.Id == id, ct);

    public async Task AddCategoryAsync(DuaCategoryEntity category, CancellationToken ct = default)
        => await context.DuaCategories.AddAsync(category, ct);

    public async Task AddDuaAsync(DuaEntity dua, CancellationToken ct = default)
        => await context.Duas.AddAsync(dua, ct);

    public Task<bool> HasDataAsync(CancellationToken ct = default)
        => context.DuaCategories.AnyAsync(ct);
}

// ── Read Repository ───────────────────────────────────────────────────────────
public sealed class DuaReadRepository(KalamDbContext context) : IDuaReadRepository
{
    public async Task<DuaCategoryDto[]> GetAllCategoriesAsync(CancellationToken ct = default)
    {
        return await context.DuaCategories
            .Select(c => new DuaCategoryDto(
                c.Id, c.Name, c.Icon,
                context.Duas.Count(d => d.CategoryId == c.Id)))
            .ToArrayAsync(ct);
    }

    public async Task<DuaDto[]> GetAllDuasAsync(CancellationToken ct = default)
    {
        return await context.Duas
            .OrderBy(d => d.Id)
            .Select(d => new DuaDto(
                d.Id, d.CategoryId, d.Title, d.Arabic,
                d.Latin, d.Translation, d.Source, d.Benefits))
            .ToArrayAsync(ct);
    }

    public async Task<DuaDto[]> GetByCategoryAsync(int categoryId, CancellationToken ct = default)
    {
        return await context.Duas
            .Where(d => d.CategoryId == categoryId)
            .OrderBy(d => d.Id)
            .Select(d => new DuaDto(
                d.Id, d.CategoryId, d.Title, d.Arabic,
                d.Latin, d.Translation, d.Source, d.Benefits))
            .ToArrayAsync(ct);
    }

    public async Task<DuaDto?> GetByIdAsync(int id, CancellationToken ct = default)
    {
        return await context.Duas
            .Where(d => d.Id == id)
            .Select(d => new DuaDto(
                d.Id, d.CategoryId, d.Title, d.Arabic,
                d.Latin, d.Translation, d.Source, d.Benefits))
            .FirstOrDefaultAsync(ct);
    }
}
