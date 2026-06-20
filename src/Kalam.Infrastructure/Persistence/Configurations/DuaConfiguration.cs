using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Kalam.Domain.Entities.Dua;

namespace Kalam.Infrastructure.Persistence.Configurations;

public sealed class DuaCategoryConfiguration : IEntityTypeConfiguration<DuaCategoryEntity>
{
    public void Configure(EntityTypeBuilder<DuaCategoryEntity> builder)
    {
        builder.ToTable("dua_categories");
        builder.HasKey(c => c.Id);
        builder.Property(c => c.Id).UseIdentityColumn();
        builder.Property(c => c.Name).IsRequired().HasMaxLength(100);
        builder.Property(c => c.Icon).IsRequired().HasMaxLength(50);
        builder.Property(c => c.CreatedAt).IsRequired();
    }
}

public sealed class DuaConfiguration : IEntityTypeConfiguration<DuaEntity>
{
    public void Configure(EntityTypeBuilder<DuaEntity> builder)
    {
        builder.ToTable("duas");
        builder.HasKey(d => d.Id);
        builder.Property(d => d.Id).UseIdentityColumn();
        builder.Property(d => d.CategoryId).IsRequired();
        builder.Property(d => d.Title).IsRequired().HasMaxLength(200);
        builder.Property(d => d.Arabic).IsRequired();
        builder.Property(d => d.Latin).IsRequired();
        builder.Property(d => d.Translation).IsRequired();
        builder.Property(d => d.Source).HasMaxLength(500);
        builder.Property(d => d.Benefits).HasMaxLength(1000);
        builder.Property(d => d.CreatedAt).IsRequired();
        builder.HasIndex(d => d.CategoryId);
    }
}
