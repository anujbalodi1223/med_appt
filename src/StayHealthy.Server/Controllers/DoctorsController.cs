using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StayHealthy.Server.Data;
using StayHealthy.Server.Models;

namespace StayHealthy.Server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DoctorsController : ControllerBase
{
    private readonly AppDbContext _db;

    public DoctorsController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<List<Doctor>>> GetAll(CancellationToken ct) =>
        Ok(await _db.Doctors.AsNoTracking().OrderBy(d => d.Id).ToListAsync(ct));
}
