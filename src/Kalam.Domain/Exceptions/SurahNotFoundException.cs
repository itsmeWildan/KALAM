namespace Kalam.Domain.Exceptions;
public sealed class SurahNotFoundException(int number)
    : DomainException($"Surah nomor {number} tidak ditemukan.");
