using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using StayHealthy.Server.Auth;
using StayHealthy.Server.Dtos;
using StayHealthy.Server.Services;

namespace StayHealthy.Server.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class AppointmentsController : ControllerBase
{
    private readonly AppointmentService _appointments;

    public AppointmentsController(AppointmentService appointments)
    {
        _appointments = appointments;
    }

    [HttpGet]
    public async Task<ActionResult<List<AppointmentDto>>> GetMine(CancellationToken ct) =>
        Ok(await _appointments.GetMineAsync(User.GetUserId(), ct));

    [HttpPost]
    public async Task<ActionResult<AppointmentDto>> Create(CreateAppointmentRequest request, CancellationToken ct) =>
        StatusCode(StatusCodes.Status201Created, await _appointments.CreateAsync(User.GetUserId(), request, ct));

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Cancel(int id, CancellationToken ct)
    {
        await _appointments.CancelAsync(User.GetUserId(), id, ct);
        return NoContent();
    }

    [HttpPost("{id:int}/review")]
    public async Task<ActionResult<AppointmentDto>> Review(int id, ReviewRequest request, CancellationToken ct) =>
        Ok(await _appointments.AddReviewAsync(User.GetUserId(), id, request, ct));
}
