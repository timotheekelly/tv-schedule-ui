import { StreamingBadge } from "./StreamingBadge";
import "./ScheduleTvRow.css";

export function ScheduleTvRow({ program }) {
  return (
    <article className="schedule-tv-row">
      <div className="schedule-tv-row-image">
        {program.backdropUrl ? (
          <img src={program.backdropUrl} alt="" />
        ) : (
          <div className="schedule-tv-row-image-placeholder" aria-hidden="true" />
        )}
      </div>

      <div className="schedule-tv-row-body">
        <h3>
          {program.title}
          {program.releaseYear && <span> ({program.releaseYear})</span>}
        </h3>

        {program.genres?.length > 0 && (
          <p className="schedule-tv-row-genres">{program.genres.join(", ")}</p>
        )}

        {program.tagline && <p className="schedule-tv-row-tagline">{program.tagline}</p>}

        {program.overview && <p className="schedule-tv-row-overview">{program.overview}</p>}

        {program.streamingBadges?.length > 0 && (
          <div className="schedule-tv-row-badges">
            {program.streamingBadges.map((badge) => (
              <StreamingBadge key={badge.platform} platform={badge.platform} />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
