namespace Kalam.Domain.Entities.Dua;
public sealed class DuaCategoryEntity
{
    public int Id { get; private set; }
    public string Name { get; private set; } = string.Empty;
    public string Icon { get; private set; } = string.Empty;
    public DateTime CreatedAt { get; private set; }

    private DuaCategoryEntity() { }

    public static DuaCategoryEntity Create(string name, string icon)
    {
        return new DuaCategoryEntity
        {
            Name = name,
            Icon = icon,
            CreatedAt = DateTime.UtcNow
        };
    }
}
