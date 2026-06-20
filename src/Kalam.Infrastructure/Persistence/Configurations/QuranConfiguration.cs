using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Kalam.Domain.Entities.Quran;

namespace Kalam.Infrastructure.Persistence.Configurations;

public sealed class SurahConfiguration : IEntityTypeConfiguration<SurahEntity>
{
    public void Configure(EntityTypeBuilder<SurahEntity> builder)
    {
        builder.ToTable("surahs");
        builder.HasKey(s => s.Id);
        builder.Property(s => s.Id).UseIdentityColumn();
        builder.Property(s => s.Number).IsRequired();
        builder.HasIndex(s => s.Number).IsUnique();
        builder.Property(s => s.NameArabic).IsRequired().HasMaxLength(100);
        builder.Property(s => s.NameLatin).IsRequired().HasMaxLength(100);
        builder.Property(s => s.NameTranslation).IsRequired().HasMaxLength(200);
        builder.Property(s => s.RevelationType).IsRequired().HasMaxLength(20);
        builder.Property(s => s.AyahCount).IsRequired();
        builder.Property(s => s.JuzStart).IsRequired();
        builder.Property(s => s.Order).IsRequired();
        builder.Property(s => s.CreatedAt).IsRequired();
    }
}

public sealed class AyahConfiguration : IEntityTypeConfiguration<AyahEntity>
{
    public void Configure(EntityTypeBuilder<AyahEntity> builder)
    {
        builder.ToTable("ayahs");
        builder.HasKey(a => a.Id);
        builder.Property(a => a.Id).UseIdentityColumn();
        builder.Property(a => a.SurahId).IsRequired();
        builder.Property(a => a.Number).IsRequired();
        builder.Property(a => a.NumberInQuran).IsRequired();
        builder.HasIndex(a => a.NumberInQuran).IsUnique();
        builder.Property(a => a.JuzNumber).IsRequired();
        builder.Property(a => a.PageNumber).IsRequired();
        builder.Property(a => a.TextArabic).IsRequired();
        builder.Property(a => a.TextArabicClean).IsRequired();
        builder.Property(a => a.TextLatin).IsRequired();
        builder.Property(a => a.TranslationId).IsRequired();
        builder.Property(a => a.AudioUrl).HasMaxLength(500);
        builder.Property(a => a.CreatedAt).IsRequired();

        // Index for juz queries
        builder.HasIndex(a => a.JuzNumber);
        builder.HasIndex(a => a.SurahId);

        // Full text search index on translation
        builder.HasIndex(a => a.TranslationId)
            .HasMethod("gin")
            .HasOperators("gin_trgm_ops");
    }
}
