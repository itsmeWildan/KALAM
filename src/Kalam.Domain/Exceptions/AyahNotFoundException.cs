namespace Kalam.Domain.Exceptions;
public sealed class AyahNotFoundException(int surahNumber, int ayahNumber)
    : DomainException($"Ayah {surahNumber}:{ayahNumber} tidak ditemukan.");
