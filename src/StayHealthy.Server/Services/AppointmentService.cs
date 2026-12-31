using Microsoft.EntityFrameworkCore;
using StayHealthy.Server.Data;
using StayHealthy.Server.Dtos;
using StayHealthy.Server.Models;

namespace StayHealthy.Server.Services;

public class AppointmentService
{
    private readonly AppDbContext _db;

    public AppointmentService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<List<AppointmentDto>> GetMineAsync(int userId, CancellationToken ct)
    {
        var appointments = await _db.Appointments
            .Include(a => a.Doctor)
            .Where(a => a.UserId == userId)
            .OrderBy(a => a.Id)
            .ToListAsync(ct);

        return appointments.Select(ToDto).ToList();
    }

    public async Task<AppointmentDto> CreateAsync(int userId, CreateAppointmentRequest request, CancellationToken ct)
    {
        // token can be older than the database (for example after a database reset)
        if (!await _db.Users.AnyAsync(u => u.Id == userId, ct))
            throw new AppException(401, "Please log in again.");

        var doctor = await _db.Doctors.FirstOrDefaultAsync(d => d.Id == request.DoctorId, ct)
            ?? throw new AppException(404, "Doctor not found.");

        var isBooking = request.Type == AppointmentTypes.Booking;

        if (isBooking)
        {
            if (request.Date is null || request.Time is null)
                throw new AppException(400, "Choose a date and a time.");

            if (request.Date < DateOnly.FromDateTime(DateTime.UtcNow))
                throw new AppException(400, "Choose a future date.");

            if (await _db.Appointments.AnyAsync(
                    a => a.DoctorId == doctor.Id && a.Date == request.Date && a.Time == request.Time, ct))
                throw new AppException(409, "That time is already booked. Choose another one.");
        }

        if (await _db.Appointments.AnyAsync(
                a => a.UserId == userId && a.DoctorId == doctor.Id && a.Type == request.Type, ct))
            throw new AppException(409, "You already have an appointment with this doctor.");

        var appointment = new Appointment
        {
            UserId = userId,
            DoctorId = doctor.Id,
            Doctor = doctor,
            Type = request.Type,
            PatientName = request.Name.Trim(),
            Phone = request.Phone,
            Date = isBooking ? request.Date : null,
            Time = isBooking ? request.Time : null
        };

        _db.Appointments.Add(appointment);

        try
        {
            await _db.SaveChangesAsync(ct);
        }
        catch (DbUpdateException)
        {
            // two people booked the same slot at the same moment, the unique index stops the second one
            throw new AppException(409, "That time was just booked. Choose another one.");
        }

        return ToDto(appointment);
    }

    public async Task CancelAsync(int userId, int id, CancellationToken ct)
    {
        _db.Appointments.Remove(await FindMineAsync(userId, id, ct));
        await _db.SaveChangesAsync(ct);
    }

    public async Task<AppointmentDto> AddReviewAsync(int userId, int id, ReviewRequest request, CancellationToken ct)
    {
        var appointment = await FindMineAsync(userId, id, ct);

        if (appointment.ReviewRating is not null)
            throw new AppException(409, "You have already reviewed this appointment.");

        appointment.ReviewerName = request.Name.Trim();
        appointment.ReviewText = request.Review.Trim();
        appointment.ReviewRating = request.Rating;
        await _db.SaveChangesAsync(ct);

        return ToDto(appointment);
    }

    private async Task<Appointment> FindMineAsync(int userId, int id, CancellationToken ct) =>
        await _db.Appointments
            .Include(a => a.Doctor)
            .FirstOrDefaultAsync(a => a.Id == id && a.UserId == userId, ct)
        ?? throw new AppException(404, "Appointment not found.");

    private static AppointmentDto ToDto(Appointment a) => new(
        a.Id, a.Type, a.DoctorId, a.Doctor!.Name, a.Doctor.Speciality,
        a.PatientName, a.Phone, a.Date, a.Time,
        a.ReviewRating is int rating ? new ReviewDto(a.ReviewerName!, a.ReviewText!, rating) : null);
}
