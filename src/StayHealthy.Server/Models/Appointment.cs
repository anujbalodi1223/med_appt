namespace StayHealthy.Server.Models;

public static class AppointmentTypes
{
    public const string Booking = "booking";
    public const string Instant = "instant";
}

public class Appointment
{
    public int Id { get; set; }

    public int UserId { get; set; }
    public User? User { get; set; }

    public int DoctorId { get; set; }
    public Doctor? Doctor { get; set; }

    public string Type { get; set; } = AppointmentTypes.Booking;
    public string PatientName { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;

    // empty for instant consultations
    public DateOnly? Date { get; set; }
    public string? Time { get; set; }

    // filled after the patient gives a review
    public string? ReviewerName { get; set; }
    public string? ReviewText { get; set; }
    public int? ReviewRating { get; set; }
}
