using System;

namespace Kalam.Domain.Entities.Dua;

public sealed class DuaEntity
{
    public int Id { get; private set; }
    public int CategoryId { get; private set; }
    public string Title { get; private set; } = string.Empty;
    public string Arabic { get; private set; } = string.Empty;
    public string Latin { get; private set; } = string.Empty;
    public string Translation { get; private set; } = string.Empty;
    public string? Source { get; private set; }
    public string? Benefits { get; private set; }
    public DateTime CreatedAt { get; private set; }

    public DuaCategoryEntity Category { get; private set; } = null!;

    private DuaEntity() { }

    public static DuaEntity Create(int categoryId, string title, string arabic, string latin, string translation, string? source = null, string? benefits = null)
    {
        return new DuaEntity
        {
            CategoryId = categoryId,
            Title = title,
            Arabic = arabic,
            Latin = latin,
            Translation = translation,
            Source = source,
            Benefits = benefits,
            CreatedAt = DateTime.UtcNow
        };
    }
}
