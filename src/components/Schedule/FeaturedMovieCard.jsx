import { StreamingBadge } from "./StreamingBadge";
import "./FeaturedMovieCard.css";

function formatRuntime(minutes) {
  if (!minutes) return null;
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return hours > 0 ? `${hours}h ${remainingMinutes}m` : `${remainingMinutes}m`;
}

export function FeaturedMovieCard({ program }) {
  return (
    <article className="featured-movie-card">
      <div className="featured-movie-poster">
        {program.posterUrl ? (
          <img src={program.posterUrl} alt="" />
        ) : (
          <div className="featured-movie-poster-placeholder" aria-hidden="true" />
        )}
      </div>

      <div className="featured-movie-body">
        <h2>{program.title}</h2>

        {program.releaseYear && <p className="featured-movie-meta">{program.releaseYear}</p>}

        {program.genres?.length > 0 && (
          <p className="featured-movie-meta">{program.genres.join(", ")}</p>
        )}

        {formatRuntime(program.runtimeMinutes) && (
          <p className="featured-movie-meta">{formatRuntime(program.runtimeMinutes)}</p>
        )}

        {program.tagline && <p className="featured-movie-tagline">{program.tagline}</p>}

        {program.overview && <p className="featured-movie-overview">{program.overview}</p>}

        {program.streamingBadges?.length > 0 && (
          <div className="featured-movie-badges">
            {program.streamingBadges.map((badge) => (
              <StreamingBadge key={badge.platform} platform={badge.platform} size="lg" />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
