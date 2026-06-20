using Kalam.Application.AiCompanion.Commands.SendMessage;
using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace Kalam.API.Controllers;

[ApiController]
[Route("api/v1/[controller]")]
public class AiController(ISender sender) : ControllerBase
{
    /// <summary>
    /// Kirim pesan ke AI Kalam. UserId bersifat anonim (Guest UUID) untuk saat ini.
    /// ConversationId bersifat opsional; jika tidak disertakan, percakapan baru akan dibuat.
    /// </summary>
    [HttpPost("chat")]
    public async Task<IActionResult> Chat([FromBody] ChatRequest request, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(request.Message))
            return BadRequest(new { error = "Pesan tidak boleh kosong." });

        // Gunakan UserId dari request, atau buat guest ID jika tidak ada
        var userId = request.UserId ?? Guid.NewGuid();

        var command = new SendMessageCommand(
            userId,
            request.ConversationId,
            request.Message);

        var result = await sender.Send(command, ct);

        return Ok(new ChatResponse(
            result.ConversationId,
            result.AssistantMessage,
            result.Recommendations));
    }
}

public record ChatRequest(
    string Message,
    Guid? ConversationId,
    Guid? UserId);

public record ChatResponse(
    Guid ConversationId,
    string AssistantMessage,
    AiRecommendation[] Recommendations);
