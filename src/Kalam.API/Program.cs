using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi.Models;
using Kalam.Application;
using Kalam.Infrastructure;
using Kalam.API.Middlewares;

var builder = WebApplication.CreateBuilder(args);

// ── Services ──────────────────────────────────────────────────────────────────
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddOpenApi();

// ── CORS (allow React frontend) ───────────────────────────────────────────────
builder.Services.AddCors(options =>
{
    options.AddPolicy("KalamFrontend", policy =>
        policy
            .WithOrigins(
                "http://localhost:5173",   // Vite dev server
                "https://*.vercel.app",    // Vercel production
                builder.Configuration["Frontend:Url"] ?? "http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials());
});

// ── Application + Infrastructure Layers ──────────────────────────────────────
builder.Services.AddApplication();
builder.Services.AddInfrastructure(builder.Configuration);

// ── HTTP Client (for Hadith API) ──────────────────────────────────────────────
builder.Services.AddHttpClient("HadithApi", client =>
{
    client.BaseAddress = new Uri("https://hadis-api-id.vercel.app/");
    client.DefaultRequestHeaders.Add("Accept", "application/json");
});

var app = builder.Build();

// ── Middleware Pipeline ───────────────────────────────────────────────────────
app.UseMiddleware<ExceptionMiddleware>();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseCors("KalamFrontend");
app.UseAuthorization();
app.MapControllers();

// ── Auto-run migrations on startup ───────────────────────────────────────────
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<Kalam.Infrastructure.Persistence.KalamDbContext>();
    await db.Database.MigrateAsync();

    // Data Seeding
    var quranSeeder = scope.ServiceProvider.GetRequiredService<Kalam.Infrastructure.Persistence.Seeders.QuranSeeder>();
    await quranSeeder.SeedAsync();

    var duaSeeder = scope.ServiceProvider.GetRequiredService<Kalam.Infrastructure.Persistence.Seeders.DuaSeeder>();
    await duaSeeder.SeedAsync();
}

app.Run();
