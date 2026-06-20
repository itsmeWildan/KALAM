using Kalam.Application.AiCompanion.Commands.SendMessage;
using Kalam.Domain.Ports;
using MediatR;

namespace Kalam.Application.AiCompanion.Queries.GetConversationHistory;

public record GetConversationHistoryQuery(Guid ConversationId, Guid UserId)
    : IRequest<ConversationHistoryDto?>;

public record ConversationHistoryDto(
    Guid Id,
    string Title,
    DateTime CreatedAt,
    MessageDto[] Messages);

public record MessageDto(
    Guid Id,
    string Role,
    string Content,
    DateTime CreatedAt);

public sealed class GetConversationHistoryHandler(IAiConversationRepository repository)
    : IRequestHandler<GetConversationHistoryQuery, ConversationHistoryDto?>
{
    public async Task<ConversationHistoryDto?> Handle(
        GetConversationHistoryQuery request, CancellationToken ct)
    {
        var conversation = await repository.GetByIdAsync(request.ConversationId, ct);
        if (conversation is null || conversation.UserId != request.UserId)
            return null;

        return new ConversationHistoryDto(
            conversation.Id,
            conversation.Title,
            conversation.CreatedAt,
            conversation.Messages
                .OrderBy(m => m.CreatedAt)
                .Select(m => new MessageDto(m.Id, m.Role, m.Content, m.CreatedAt))
                .ToArray());
    }
}
