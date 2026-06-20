using Kalam.Application.Hadith.Queries.GetHadithBooks;
using Kalam.Application.Hadith.Queries.GetHadiths;
using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace Kalam.API.Controllers;

[ApiController]
[Route("api/v1/[controller]")]
public class HadithController(IMediator mediator) : ControllerBase
{
    [HttpGet("books")]
    public async Task<IActionResult> GetBooks(CancellationToken ct)
    {
        var result = await mediator.Send(new GetHadithBooksQuery(), ct);
        return Ok(result);
    }

    [HttpGet("books/{bookId}")]
    public async Task<IActionResult> GetHadiths(string bookId, [FromQuery] int start = 1, [FromQuery] int end = 50, CancellationToken ct = default)
    {
        var result = await mediator.Send(new GetHadithsQuery(bookId, start, end), ct);
        if (result == null) return NotFound($"Book {bookId} not found or no hadiths in range.");
        return Ok(result);
    }
}
