using System.ComponentModel.DataAnnotations;

namespace StayHealthy.Server.Dtos;

public class RegisterRequest
{
    [Required, RegularExpression("^(Patient|Doctor)$", ErrorMessage = "Choose a role: Patient or Doctor.")]
    public string Role { get; set; } = string.Empty;

    [Required, MinLength(2), MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [Required, EmailAddress, MaxLength(150)]
    public string Email { get; set; } = string.Empty;

    [Required, RegularExpression("^[0-9]{10}$", ErrorMessage = "Phone number must be 10 digits.")]
    public string Phone { get; set; } = string.Empty;

    [Required, MinLength(8, ErrorMessage = "Password must be at least 8 characters."), MaxLength(100)]
    public string Password { get; set; } = string.Empty;
}

public class LoginRequest
{
    [Required, EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required]
    public string Password { get; set; } = string.Empty;
}

public class UpdateProfileRequest
{
    [Required, MinLength(2), MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [Required, RegularExpression("^[0-9]{10}$", ErrorMessage = "Phone number must be 10 digits.")]
    public string Phone { get; set; } = string.Empty;
}

public record UserDto(int Id, string Role, string Name, string Email, string Phone);

public record AuthResponse(string Message, string Token, DateTime ExpiresAt, UserDto User);
