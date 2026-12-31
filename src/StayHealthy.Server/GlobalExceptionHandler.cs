using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;

namespace StayHealthy.Server;

public class GlobalExceptionHandler : IExceptionHandler
{
    private readonly ILogger<GlobalExceptionHandler> _logger;

    public GlobalExceptionHandler(ILogger<GlobalExceptionHandler> logger)
    {
        _logger = logger;
    }

    public async ValueTask<bool> TryHandleAsync(HttpContext context, Exception exception, CancellationToken ct)
    {
        var appException = exception as AppException;

        if (appException is null)
            _logger.LogError(exception, "Unhandled error on {Path}", context.Request.Path);

        var status = appException?.StatusCode ?? StatusCodes.Status500InternalServerError;

        context.Response.StatusCode = status;
        await context.Response.WriteAsJsonAsync(new ProblemDetails
        {
            Status = status,
            Title = "Request failed",
            Detail = appException?.Message ?? "Something went wrong on the server."
        }, ct);

        return true;
    }
}
