using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using StayHealthy.Server.Auth;
using StayHealthy.Server.Dtos;
using StayHealthy.Server.Services;

namespace StayHealthy.Server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly AuthService _authService;

    public AuthController(AuthService authService)
    {
        _authService = authService;
    }

    [HttpPost("register")]
    public async Task<ActionResult<AuthResponse>> Register(RegisterRequest request, CancellationToken ct) =>
        StatusCode(StatusCodes.Status201Created, await _authService.RegisterAsync(request, ct));

    [HttpPost("login")]
    public async Task<ActionResult<AuthResponse>> Login(LoginRequest request, CancellationToken ct) =>
        Ok(await _authService.LoginAsync(request, ct));

    [Authorize]
    [HttpGet("user")]
    public async Task<ActionResult<UserDto>> GetProfile(CancellationToken ct) =>
        Ok(await _authService.GetProfileAsync(User.GetUserId(), ct));

    [Authorize]
    [HttpPut("user")]
    public async Task<ActionResult<UserDto>> UpdateProfile(UpdateProfileRequest request, CancellationToken ct) =>
        Ok(await _authService.UpdateProfileAsync(User.GetUserId(), request, ct));
}
