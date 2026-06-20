using Kalam.Domain.Entities.AI;
using Kalam.Application.AiCompanion.Commands.SendMessage;

namespace Kalam.Application.AiCompanion.Commands.SendMessage;

/// <summary>
/// Port (interface) untuk AI service — Infrastructure akan mengimplementasi dengan Gemini.
/// Didefinisikan di Application layer agar tidak bocor ke Domain.
/// </summary>
public interface IAiService
{
    Task<AiServiceResult> GenerateResponseAsync(
        string userMessage,
        IReadOnlyCollection<AiMessageEntity> history,
        CancellationToken ct = default);
}

public record AiServiceResult(
    string Message,
    AiRecommendation[] Recommendations);
