namespace Kalam.Domain.Entities.AI;
public sealed class AiMessageEntity
{
    public Guid Id { get; private set; }
    public Guid ConversationId { get; private set; }
    public string Role { get; private set; } = string.Empty; // "user" | "assistant"
    public string Content { get; private set; } = string.Empty;
    public DateTime CreatedAt { get; private set; }

    private AiMessageEntity() { }

    internal static AiMessageEntity Create(Guid conversationId, string role, string content)
    {
        return new AiMessageEntity
        {
            Id = Guid.NewGuid(),
            ConversationId = conversationId,
            Role = role,
            Content = content,
            CreatedAt = DateTime.UtcNow
        };
    }
}
