using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Kalam.Domain.Entities.Hadith;

namespace Kalam.Infrastructure.Persistence.Configurations;

public sealed class HadithCollectionConfiguration : IEntityTypeConfiguration<HadithCollectionEntity>
{
    public void Configure(EntityTypeBuilder<HadithCollectionEntity> builder)
    {
        builder.ToTable("hadith_collections");
        builder.HasKey(h => h.Id);
        builder.Property(h => h.Id).UseIdentityColumn();
        builder.Property(h => h.Name).IsRequired().HasMaxLength(100);
        builder.Property(h => h.NameArabic).IsRequired().HasMaxLength(200);
        builder.Property(h => h.ApiKey).IsRequired().HasMaxLength(50);
        builder.HasIndex(h => h.ApiKey).IsUnique();
        builder.Property(h => h.TotalHadith).IsRequired();
        builder.Property(h => h.CreatedAt).IsRequired();
    }
}
