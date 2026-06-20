using Microsoft.EntityFrameworkCore;
using Kalam.Domain.Entities.Quran;
using Kalam.Domain.Entities.Dua;
using Kalam.Domain.Entities.AI;
using Kalam.Domain.Entities.Hadith;

namespace Kalam.Infrastructure.Persistence;

public sealed class KalamDbContext(DbContextOptions<KalamDbContext> options) : DbContext(options)
{
    // ── Quran ─────────────────────────────────────────────────
    public DbSet<SurahEntity> Surahs => Set<SurahEntity>();
    public DbSet<AyahEntity> Ayahs => Set<AyahEntity>();

    // ── Hadith ────────────────────────────────────────────────
    public DbSet<HadithCollectionEntity> HadithCollections => Set<HadithCollectionEntity>();

    // ── Dua ───────────────────────────────────────────────────
    public DbSet<DuaCategoryEntity> DuaCategories => Set<DuaCategoryEntity>();
    public DbSet<DuaEntity> Duas => Set<DuaEntity>();

    // ── AI ────────────────────────────────────────────────────
    public DbSet<ConversationEntity> Conversations => Set<ConversationEntity>();
    public DbSet<AiMessageEntity> AiMessages => Set<AiMessageEntity>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.HasPostgresExtension("pg_trgm");
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(KalamDbContext).Assembly);
        
        modelBuilder.Entity<DuaEntity>(entity =>
        {
            entity.HasKey(d => d.Id);
            entity.Property(d => d.Id).ValueGeneratedOnAdd();
            entity.Property(d => d.Title).HasMaxLength(255);
        });

        base.OnModelCreating(modelBuilder);
    }
}
