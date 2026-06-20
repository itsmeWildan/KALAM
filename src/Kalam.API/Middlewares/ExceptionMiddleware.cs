using System.Net;
using System.Text.Json;
using Kalam.Domain.Exceptions;

namespace Kalam.API.Middlewares;

public sealed class ExceptionMiddleware(RequestDelegate next, ILogger<ExceptionMiddleware> logger)
{
    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            await next(context);
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "Unhandled exception: {Message}", ex.Message);
            await HandleExceptionAsync(context, ex);
        }
    }

    private static Task HandleExceptionAsync(HttpContext context, Exception exception)
    {
        var (statusCode, message) = exception switch
        {
            AyahNotFoundException => (HttpStatusCode.NotFound, exception.Message),
            SurahNotFoundException => (HttpStatusCode.NotFound, exception.Message),
            DomainException domainEx => (HttpStatusCode.BadRequest, domainEx.Message),
            _ => (HttpStatusCode.InternalServerError, "Terjadi kesalahan pada server.")
        };

        var response = new
        {
            status = (int)statusCode,
            message,
            timestamp = DateTime.UtcNow
        };

        context.Response.ContentType = "application/json";
        context.Response.StatusCode = (int)statusCode;

        return context.Response.WriteAsync(
            JsonSerializer.Serialize(response, new JsonSerializerOptions
            {
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase
            }));
    }
}
