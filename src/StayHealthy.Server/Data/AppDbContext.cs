using Microsoft.EntityFrameworkCore;
using StayHealthy.Server.Models;

namespace StayHealthy.Server.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User> Users => Set<User>();
    public DbSet<Doctor> Doctors => Set<Doctor>();
    public DbSet<Appointment> Appointments => Set<Appointment>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>(user =>
        {
            user.Property(u => u.Role).HasMaxLength(20);
            user.Property(u => u.Name).HasMaxLength(100);
            user.Property(u => u.Email).HasMaxLength(150);
            user.Property(u => u.Phone).HasMaxLength(10);
            user.HasIndex(u => u.Email).IsUnique();
        });

        modelBuilder.Entity<Appointment>(appointment =>
        {
            appointment.Property(a => a.Type).HasMaxLength(20);
            appointment.Property(a => a.PatientName).HasMaxLength(100);
            appointment.Property(a => a.Phone).HasMaxLength(10);
            appointment.Property(a => a.Time).HasMaxLength(10);
            appointment.Property(a => a.ReviewerName).HasMaxLength(100);
            appointment.Property(a => a.ReviewText).HasMaxLength(1000);

            // one doctor cannot have two bookings in the same slot
            appointment.HasIndex(a => new { a.DoctorId, a.Date, a.Time }).IsUnique();

            // one user cannot book the same doctor twice
            appointment.HasIndex(a => new { a.UserId, a.DoctorId, a.Type }).IsUnique();
        });

        modelBuilder.Entity<Doctor>(doctor =>
        {
            doctor.Property(d => d.Name).HasMaxLength(100);
            doctor.Property(d => d.Speciality).HasMaxLength(50);
            doctor.Property(d => d.City).HasMaxLength(50);

            // demo doctors, not real people
            doctor.HasData(
                new Doctor { Id = 1, Name = "Dr. Meera Kulkarni", Speciality = "Cardiologist", City = "Pune", Experience = 14, Rating = 4.8 },
                new Doctor { Id = 2, Name = "Dr. Arvind Rao", Speciality = "Dentist", City = "Bengaluru", Experience = 9, Rating = 4.6 },
                new Doctor { Id = 3, Name = "Dr. Sana Qureshi", Speciality = "Dermatologist", City = "Delhi", Experience = 7, Rating = 4.7 },
                new Doctor { Id = 4, Name = "Dr. Joseph Thomas", Speciality = "General Physician", City = "Kochi", Experience = 18, Rating = 4.9 },
                new Doctor { Id = 5, Name = "Dr. Ritu Bhandari", Speciality = "Gynecologist", City = "Dehradun", Experience = 12, Rating = 4.8 },
                new Doctor { Id = 6, Name = "Dr. Karan Sethi", Speciality = "Orthopedist", City = "Chandigarh", Experience = 11, Rating = 4.5 },
                new Doctor { Id = 7, Name = "Dr. Lakshmi Iyer", Speciality = "Pediatrician", City = "Chennai", Experience = 16, Rating = 4.9 },
                new Doctor { Id = 8, Name = "Dr. Vikram Joshi", Speciality = "General Physician", City = "Jaipur", Experience = 6, Rating = 4.4 });
        });
    }
}
