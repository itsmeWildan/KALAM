namespace Kalam.Domain.ValueObjects;
public sealed record ArabicText
{
    public string Value { get; }
    private ArabicText(string value) => Value = value;
    public static ArabicText Create(string value)
    {
        if (string.IsNullOrWhiteSpace(value))
            throw new ArgumentException("Teks Arab tidak boleh kosong.");
        return new ArabicText(value);
    }
    public override string ToString() => Value;
}
