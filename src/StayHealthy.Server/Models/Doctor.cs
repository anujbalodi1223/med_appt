namespace StayHealthy.Server.Models;

public class Doctor
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Speciality { get; set; } = string.Empty;
    public string City { get; set; } = string.Empty;
    public int Experience { get; set; }
    public double Rating { get; set; }
}
