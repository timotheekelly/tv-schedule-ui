import { useState } from "react";
import "./ScheduleCell.css";

export function ScheduleCell({ program, placeholder, onAddClick, onSwitch, onRemove }) {
  const [menuOpen, setMenuOpen] = useState(false);

  if (!program) {
    return (
      <button type="button" className="schedule-cell schedule-cell-empty" onClick={onAddClick}>
        + {placeholder}
      </button>
    );
  }

  return (
    <div className="schedule-cell schedule-cell-filled">
      <div className="schedule-cell-thumb">
        {program.posterUrl || program.backdropUrl ? (
          <img src={program.backdropUrl ?? program.posterUrl} alt="" />
        ) : null}
      </div>

      <span className="schedule-cell-title">{program.title}</span>

      <div className="schedule-cell-menu">
        <button
          type="button"
          className="schedule-cell-menu-trigger"
          aria-label="Show options"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          •••
        </button>

        {menuOpen && (
          <div className="schedule-cell-menu-dropdown" onMouseLeave={() => setMenuOpen(false)}>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onSwitch();
              }}
            >
              Switch
            </button>
            <button
              type="button"
              className="danger"
              onClick={() => {
                setMenuOpen(false);
                onRemove();
              }}
            >
              Remove
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
