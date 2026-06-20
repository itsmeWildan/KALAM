namespace Kalam.Domain.Entities.AI;
public sealed class ConversationEntity
{
    public Guid Id { get; private set; }
    public Guid UserId { get; private set; }
    public string Title { get; private set; } = string.Empty;
    public DateTime CreatedAt { get; private set; }
    public DateTime UpdatedAt { get; private set; }
    private readonly List<AiMessageEntity> _messages = [];
    public IReadOnlyCollection<AiMessageEntity> Messages => _messages.AsReadOnly();

    private ConversationEntity() { }

    public static ConversationEntity Create(Guid userId, string title = "Percakapan Baru")
    {
        return new ConversationEntity
        {
            Id = Guid.NewGuid(),
            UserId = userId,
            Title = title,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };
    }

    public void AddMessage(string role, string content)
    {
        _messages.Add(AiMessageEntity.Create(Id, role, content));
        UpdatedAt = DateTime.UtcNow;
    }
}
