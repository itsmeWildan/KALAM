using Kalam.Application.AiCompanion.Commands.SendMessage;
using Kalam.Domain.Entities.AI;

namespace Kalam.Infrastructure.Services;

public sealed class MockAiService : IAiService
{
    public Task<AiServiceResult> GenerateResponseAsync(string message, IReadOnlyCollection<AiMessageEntity> history, CancellationToken ct = default)
    {
        return Task.FromResult(new AiServiceResult(
            "Ini adalah respons AI tiruan (mock) karena Gemini belum diimplementasikan.",
            []));
    }
}
