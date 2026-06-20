namespace Kalam.Domain.ValueObjects;
public sealed record TranslationText
{
    public string Value { get; }
    public string LanguageCode { get; }
    private TranslationText(string value, string languageCode)
    { Value = value; LanguageCode = languageCode; }
    public static TranslationText Create(string value, string languageCode = "id")
    {
        if (string.IsNullOrWhiteSpace(value))
            throw new ArgumentException("Teks terjemahan tidak boleh kosong.");
        return new TranslationText(value, languageCode);
    }
    public override string ToString() => Value;
}
