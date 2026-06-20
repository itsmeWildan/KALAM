using System;
using System.Collections.Generic;
using System.Net.Http;
using System.Net.Http.Json;
using System.Threading;
using System.Threading.Tasks;
using Kalam.Domain.ReadPorts;
using Microsoft.Extensions.Logging;

namespace Kalam.Infrastructure.Services;

public sealed class HadithApiClient(IHttpClientFactory httpClientFactory, ILogger<HadithApiClient> logger) : IHadithApiClient
{
    public async Task<IReadOnlyList<HadithBookDto>> GetBooksAsync(CancellationToken ct = default)
    {
        var client = httpClientFactory.CreateClient("HadithApi");
        try
        {
            var response = await client.GetFromJsonAsync<HadithBookApiDto[]>("/hadith", ct);
            if (response == null) return Array.Empty<HadithBookDto>();

            var books = new List<HadithBookDto>();
            foreach (var b in response)
            {
                books.Add(new HadithBookDto(b.Name, b.Slug, b.Total));
            }
            return books;
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "Failed to fetch hadith books.");
            return Array.Empty<HadithBookDto>();
        }
    }

    public async Task<HadithCollectionResponseDto?> GetHadithsAsync(string bookId, int rangeStart, int rangeEnd, CancellationToken ct = default)
    {
        var client = httpClientFactory.CreateClient("HadithApi");
        try
        {
            // The API uses pagination: ?page=1&limit=20
            int page = 1;
            int limit = rangeEnd - rangeStart + 1; // E.g., 20

            var response = await client.GetFromJsonAsync<HadithCollectionApiDto>($"/hadith/{bookId}?page={page}&limit={limit}", ct);
            
            if (response == null) return null;

            return new HadithCollectionResponseDto(
                response.Name,
                response.Slug,
                response.Total,
                limit,
                response.Items
            );
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "Failed to fetch hadiths for book {BookId}", bookId);
            return null;
        }
    }

    private class HadithBookApiDto
    {
        public string Name { get; set; } = string.Empty;
        public string Slug { get; set; } = string.Empty;
        public int Total { get; set; }
    }

    private class HadithCollectionApiDto
    {
        public string Name { get; set; } = string.Empty;
        public string Slug { get; set; } = string.Empty;
        public int Total { get; set; }
        public HadithDto[] Items { get; set; } = Array.Empty<HadithDto>();
    }
}
