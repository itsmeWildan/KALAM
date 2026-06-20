namespace Kalam.Domain.ValueObjects;
public sealed record AudioUrl
{
    public string Value { get; }
    private AudioUrl(string value) => Value = value;
    public static AudioUrl? Create(string? value)
    {
        if (string.IsNullOrWhiteSpace(value)) return null;
        return new AudioUrl(value);
    }
    public override string ToString() => Value;
}
