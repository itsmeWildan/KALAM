using Kalam.Domain.Entities.AI;
using Kalam.Domain.Ports;
using Kalam.Application.Common.Interfaces;
using MediatR;

namespace Kalam.Application.AiCompanion.Commands.SendMessage;

public record SendMessageCommand(
    Guid UserId,
    Guid? ConversationId,
    string UserMessage) : IRequest<SendMessageResult>;

public record SendMessageResult(
    Guid ConversationId,
    string AssistantMessage,
    AiRecommendation[] Recommendations);

public record AiRecommendation(
    string Type,       // "ayah" | "dua" | "hadith"
    int ReferenceId,
    string Title,
    string Preview,
    double RelevanceScore);

public sealed class SendMessageHandler(
    IAiConversationRepository conversationRepo,
    IAiService aiService,
    IUnitOfWork unitOfWork) : IRequestHandler<SendMessageCommand, SendMessageResult>
{
    public async Task<SendMessageResult> Handle(SendMessageCommand request, CancellationToken ct)
    {
        // 1. Get or create conversation
        ConversationEntity conversation;
        bool isNew = false;

        if (request.ConversationId.HasValue)
        {
            conversation = await conversationRepo.GetByIdAsync(request.ConversationId.Value, ct)
                ?? ConversationEntity.Create(request.UserId);
        }
        else
        {
            conversation = ConversationEntity.Create(request.UserId);
            isNew = true;
        }

        // 2. Untuk conversation baru: simpan ke DB dulu agar FK messages tidak melanggar constraint
        if (isNew)
        {
            await conversationRepo.AddAsync(conversation, ct);
            await unitOfWork.SaveChangesAsync(ct); // Commit conversation parent dulu
        }

        // 3. Ambil riwayat (tanpa pesan user saat ini) untuk dikirim ke AI sebagai konteks
        var historyForAi = conversation.Messages.ToList();

        // 4. Call AI service
        var aiResult = await aiService.GenerateResponseAsync(
            request.UserMessage,
            historyForAi,
            ct);

        // 5. Tambahkan pesan user dan respons AI ke conversation
        conversation.AddMessage("user", request.UserMessage);
        conversation.AddMessage("assistant", aiResult.Message);

        // 6. Persist messages
        await conversationRepo.UpdateAsync(conversation, ct);
        await unitOfWork.SaveChangesAsync(ct);

        return new SendMessageResult(
            conversation.Id,
            aiResult.Message,
            aiResult.Recommendations);
    }
}
