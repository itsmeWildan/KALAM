using Kalam.Domain.Entities.AI;
namespace Kalam.Domain.Ports;
public interface IAiConversationRepository
{
    Task<ConversationEntity?> GetByIdAsync(Guid id, CancellationToken ct = default);
    Task<List<ConversationEntity>> GetByUserIdAsync(Guid userId, CancellationToken ct = default);
    Task AddAsync(ConversationEntity conversation, CancellationToken ct = default);
    Task UpdateAsync(ConversationEntity conversation, CancellationToken ct = default);
}
