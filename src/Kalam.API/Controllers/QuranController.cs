using Kalam.Application.Quran.Queries.GetSurahs;
using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace Kalam.API.Controllers;

[ApiController]
[Route("api/v1/[controller]")]
public class QuranController(ISender sender) : ControllerBase
{
    [HttpGet("surahs")]
    public async Task<IActionResult> GetSurahs(CancellationToken ct)
    {
        var query = new GetSurahsQuery();
        var result = await sender.Send(query, ct);
        return Ok(result);
    }

    [HttpGet("surahs/{number}")]
    public async Task<IActionResult> GetSurah(int number, CancellationToken ct)
    {
        var query = new Kalam.Application.Quran.Queries.GetSurahDetail.GetSurahDetailQuery(number);
        var result = await sender.Send(query, ct);
        if (result == null) return NotFound();
        return Ok(result);
    }
}
