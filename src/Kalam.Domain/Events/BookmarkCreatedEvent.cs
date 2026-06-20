namespace Kalam.Domain.Events;
public sealed record BookmarkCreatedEvent(
    Guid UserId,
    int AyahId,
    DateTime CreatedAt);
