using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using StayHealthy.Server.Auth;
using StayHealthy.Server.Data;
using StayHealthy.Server.Dtos;
using StayHealthy.Server.Models;

namespace StayHealthy.Server.Services;

public class AuthService
{
    private readonly AppDbContext _db;
    private readonly JwtTokenService _tokenService;
    private readonly IPasswordHasher<User> _passwordHasher;

    public AuthService(AppDbContext db, JwtTokenService tokenService, IPasswordHasher<User> passwordHasher)
    {
        _db = db;
        _tokenService = tokenService;
        _passwordHasher = passwordHasher;
    }

    public async Task<AuthResponse> RegisterAsync(RegisterRequest request, CancellationToken ct)
    {
        var email = request.Email.Trim().ToLower();

        if (await _db.Users.AnyAsync(u => u.Email == email, ct))
            throw new AppException(409, "An account with this email already exists.");

        var user = new User
        {
            Role = request.Role,
            Name = request.Name.Trim(),
            Email = email,
            Phone = request.Phone
        };
        user.PasswordHash = _passwordHasher.HashPassword(user, request.Password);

        _db.Users.Add(user);
        await _db.SaveChangesAsync(ct);

        return CreateResponse(user, "User registered successfully");
    }

    public async Task<AuthResponse> LoginAsync(LoginRequest request, CancellationToken ct)
    {
        var email = request.Email.Trim().ToLower();
        var user = await _db.Users.FirstOrDefaultAsync(u => u.Email == email, ct);

        // same message for both cases
        if (user is null ||
            _passwordHasher.VerifyHashedPassword(user, user.PasswordHash, request.Password) == PasswordVerificationResult.Failed)
            throw new AppException(401, "Email or password is incorrect.");

        return CreateResponse(user, "Login successful");
    }

    public async Task<UserDto> GetProfileAsync(int userId, CancellationToken ct) =>
        ToDto(await FindUserAsync(userId, ct));

    public async Task<UserDto> UpdateProfileAsync(int userId, UpdateProfileRequest request, CancellationToken ct)
    {
        var user = await FindUserAsync(userId, ct);
        user.Name = request.Name.Trim();
        user.Phone = request.Phone;
        await _db.SaveChangesAsync(ct);

        return ToDto(user);
    }

    private async Task<User> FindUserAsync(int userId, CancellationToken ct) =>
        await _db.Users.FirstOrDefaultAsync(u => u.Id == userId, ct)
            ?? throw new AppException(401, "Please log in again.");

    private AuthResponse CreateResponse(User user, string message)
    {
        var (token, expiresAt) = _tokenService.CreateToken(user);
        return new AuthResponse(message, token, expiresAt, ToDto(user));
    }

    private static UserDto ToDto(User user) => new(user.Id, user.Role, user.Name, user.Email, user.Phone);
}
