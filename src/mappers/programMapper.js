export function toProgramCard(program) {
  if (!program) return null;

  return {
    id: normalizeId(program.id),
    title: program.title,
    type: program.mediaType,
    typeLabel: toProgramTypeLabel(program.mediaType),
    releaseYear: program.releaseYear ?? null,
    genres: program.genres ?? [],
    tagline: program.tagline ?? null,
    overview: program.overview ?? null,
    runtimeMinutes: program.runtime ?? program.runtimeMinutes ?? null,
    posterUrl: program.poster ?? program.posterUrl ?? null,
    backdropUrl: program.backdrop ?? program.backdropUrl ?? null,
    streamingBadges: toStreamingBadges(program.streamingOptions)
  };
}

export function toProgramCards(programs) {
  return (programs ?? []).map(toProgramCard);
}

// The backend doesn't consistently serialize ids the same way across
// endpoints (hex string from /api/programs, a raw ObjectId-shaped value from
// entries embedded in /api/schedules) - normalize defensively.
function normalizeId(id) {
  if (typeof id === "string") return id;
  if (id && typeof id === "object" && typeof id.$oid === "string") return id.$oid;
  return id != null ? String(id) : null;
}

function toProgramTypeLabel(mediaType) {
  switch (mediaType) {
    case "MOVIE":
      return "Movie";
    case "TV_SHOW":
      return "TV Show";
    default:
      return "Program";
  }
}

// streamingOptions is a list of per-region availability blocks. The backend
// doesn't populate this from /api/programs today, so this quietly returns an
// empty list whenever it's missing rather than erroring.
function toStreamingBadges(streamingOptions) {
  if (!streamingOptions || streamingOptions.length === 0) return [];

  const providers = streamingOptions.flatMap((option) => option.providers ?? []);
  const watchUrl = streamingOptions.find((option) => option.watchUrl)?.watchUrl ?? null;

  const seen = new Set();
  return providers
    .filter((provider) => {
      if (seen.has(provider.providerName)) return false;
      seen.add(provider.providerName);
      return true;
    })
    .map((provider) => ({
      platform: provider.providerName,
      url: watchUrl ?? "#"
    }));
}
