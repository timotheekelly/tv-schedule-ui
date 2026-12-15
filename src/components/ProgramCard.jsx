import "./ProgramCard.css";

export function ProgramCard({ program, onEdit, onDelete }) {
  return (
    <article className="program-card">
      <div className="program-poster-frame">
        {program.posterUrl ? (
          <img
            src={program.posterUrl}
            alt={`${program.title} poster`}
            className="program-poster"
          />
        ) : (
          <div className="program-poster-placeholder">
            <span>{program.typeLabel}</span>
          </div>
        )}
      </div>

      <div className="program-card-body">
        <div className="program-card-meta">
          <p className="program-type">{program.typeLabel}</p>

          {program.releaseYear && <p className="program-platform">{program.releaseYear}</p>}
        </div>

        <h2>{program.title}</h2>

        {program.genres?.length > 0 && (
          <p className="program-genres">{program.genres.join(" · ")}</p>
        )}

        {program.overview && <p className="program-description">{program.overview}</p>}

        <div className="program-card-footer">
          {program.streamingBadges?.length > 0 && (
            <p className="program-platform">
              {program.streamingBadges.map((badge) => badge.platform).join(", ")}
            </p>
          )}

          {(onEdit || onDelete) && (
            <div className="program-card-actions">
              {onEdit && (
                <button
                  type="button"
                  className="program-card-action"
                  onClick={() => onEdit(program)}
                >
                  Edit
                </button>
              )}

              {onDelete && (
                <button
                  type="button"
                  className="program-card-action danger"
                  onClick={() => onDelete(program)}
                >
                  Delete
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}