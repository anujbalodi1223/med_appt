using System.ComponentModel.DataAnnotations;

namespace StayHealthy.Server.Dtos;

public class CreateAppointmentRequest
{
    public int DoctorId { get; set; }

    [Required, RegularExpression("^(booking|instant)$")]
    public string Type { get; set; } = string.Empty;

    [Required, MinLength(2), MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [Required, RegularExpression("^[0-9]{10}$", ErrorMessage = "Phone number must be 10 digits.")]
    public string Phone { get; set; } = string.Empty;

    // needed only when Type is "booking"
    public DateOnly? Date { get; set; }

    [RegularExpression("^(0[1-9]|1[0-2]):00 (AM|PM)$", ErrorMessage = "Choose a valid time slot.")]
    public string? Time { get; set; }
}

public class ReviewRequest
{
    [Required, MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [Required, MaxLength(1000)]
    public string Review { get; set; } = string.Empty;

    [Range(1, 5, ErrorMessage = "Choose a rating from 1 to 5.")]
    public int Rating { get; set; }
}

public record ReviewDto(string Name, string Review, int Rating);

public record AppointmentDto(
    int Id,
    string Type,
    int DoctorId,
    string DoctorName,
    string Speciality,
    string Name,
    string Phone,
    DateOnly? Date,
    string? Time,
    ReviewDto? Review);
