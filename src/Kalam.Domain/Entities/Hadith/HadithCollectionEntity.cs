namespace Kalam.Domain.Entities.Hadith;
public sealed class HadithCollectionEntity
{
    public int Id { get; private set; }
    public string Name { get; private set; } = string.Empty;        // e.g. "Bukhari"
    public string NameArabic { get; private set; } = string.Empty;
    public string ApiKey { get; private set; } = string.Empty;      // key untuk HadithAPI.com
    public int TotalHadith { get; private set; }
    public DateTime CreatedAt { get; private set; }

    private HadithCollectionEntity() { }

    public static HadithCollectionEntity Create(
        string name, string nameArabic, string apiKey, int totalHadith)
    {
        return new HadithCollectionEntity
        {
            Name = name,
            NameArabic = nameArabic,
            ApiKey = apiKey,
            TotalHadith = totalHadith,
            CreatedAt = DateTime.UtcNow
        };
    }
}
