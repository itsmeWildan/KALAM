using Microsoft.EntityFrameworkCore;
using Kalam.Domain.Entities.AI;
using Kalam.Domain.Ports;

namespace Kalam.Infrastructure.Persistence.Repositories;

public sealed class AiConversationRepository(KalamDbContext context) : IAiConversationRepository
{
    public Task<ConversationEntity?> GetByIdAsync(Guid id, CancellationToken ct = default)
        => context.Conversations
            .Include(c => c.Messages)
            .FirstOrDefaultAsync(c => c.Id == id, ct);

    public Task<List<ConversationEntity>> GetByUserIdAsync(Guid userId, CancellationToken ct = default)
        => context.Conversations
            .Where(c => c.UserId == userId)
            .OrderByDescending(c => c.UpdatedAt)
            .ToListAsync(ct);

    public async Task AddAsync(ConversationEntity conversation, CancellationToken ct = default)
        => await context.Conversations.AddAsync(conversation, ct);

    public Task UpdateAsync(ConversationEntity conversation, CancellationToken ct = default)
    {
        context.Conversations.Update(conversation);
        return Task.CompletedTask;
    }
}
