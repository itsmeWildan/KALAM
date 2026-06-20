using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Kalam.Application.Common.Interfaces;
using Kalam.Application.AiCompanion.Commands.SendMessage;
using Kalam.Domain.Ports;
using Kalam.Domain.ReadPorts;
using Kalam.Infrastructure.Persistence;
using Kalam.Infrastructure.Persistence.Repositories;
using Kalam.Infrastructure.Persistence.Seeders;

namespace Kalam.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        // ── Database (Supabase PostgreSQL) ────────────────────────────────────
        services.AddDbContext<KalamDbContext>(options =>
            options.UseNpgsql(
                configuration.GetConnectionString("DefaultConnection"),
                npgsql => npgsql.MigrationsAssembly(typeof(KalamDbContext).Assembly.FullName)));

        // ── Unit of Work ──────────────────────────────────────────────────────
        services.AddScoped<IUnitOfWork, UnitOfWork>();

        // ── Write Repositories (Domain Ports → Infrastructure Adapters) ───────
        services.AddScoped<IQuranRepository, QuranRepository>();
        services.AddScoped<IDuaRepository, DuaRepository>();
        services.AddScoped<IAiConversationRepository, AiConversationRepository>();

        // ── Read Repositories (CQRS Read side) ───────────────────────────────
        services.AddScoped<IQuranReadRepository, QuranReadRepository>();
        services.AddScoped<IDuaReadRepository, DuaReadRepository>();
        services.AddScoped<IHadithApiClient, Kalam.Infrastructure.Services.HadithApiClient>();

        // Register Seeders
        services.AddScoped<QuranSeeder>();
        services.AddScoped<DuaSeeder>();

        // ── AI Service (Groq adapter) ─────────────────────────────────────────
        services.AddHttpClient("GroqApi");
        services.AddScoped<IAiService, Kalam.Infrastructure.Services.GroqAiService>();

        // ── Redis Cache (Upstash) ─────────────────────────────────────────────
        var redisConn = configuration.GetConnectionString("Redis");
        if (!string.IsNullOrEmpty(redisConn))
        {
            // Note: Add package Microsoft.Extensions.Caching.StackExchangeRedis when deploying
            // services.AddStackExchangeRedisCache(options => options.Configuration = redisConn);
            services.AddDistributedMemoryCache();
        }
        else
        {
            services.AddDistributedMemoryCache(); // fallback for local dev
        }

        // ── Seeders ───────────────────────────────────────────────────────────
        services.AddHttpClient();
        services.AddTransient<Kalam.Infrastructure.Persistence.Seeders.QuranSeeder>();

        return services;
    }
}
