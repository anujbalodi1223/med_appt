namespace StayHealthy.Server;

// Thrown by services. GlobalExceptionHandler turns it into an HTTP response.
public class AppException : Exception
{
    public int StatusCode { get; }

    public AppException(int statusCode, string message) : base(message)
    {
        StatusCode = statusCode;
    }
}
