using Kalam.Application.Dua.Queries.GetAllDuas;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using System.Threading;
using System.Threading.Tasks;

namespace Kalam.API.Controllers;

[ApiController]
[Route("api/v1/[controller]")]
public class DuaController(ISender sender) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetAllDuas(CancellationToken ct)
    {
        var query = new GetAllDuasQuery();
        var result = await sender.Send(query, ct);
        return Ok(result);
    }
}
