using Kalam.Domain.ReadPorts;
using MediatR;
using System.Collections.Generic;

namespace Kalam.Application.Quran.Queries.GetSurahs;

public record GetSurahsQuery : IRequest<IReadOnlyList<SurahListItemDto>>;
