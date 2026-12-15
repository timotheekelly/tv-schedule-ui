import { useState } from "react";
import { saveSchedule } from "../../api/schedulesApi";
import { ScheduleCell } from "../../components/Schedule/ScheduleCell";
import { SearchPlaceholderModal } from "../../components/Schedule/SearchPlaceholderModal";
import { addDays, formatDayLabel, formatShortDate, isSameDate, mondayOf } from "../../utils/formatDate";
import "./CreateSchedulePage.css";

function toIsoDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function buildWeekPlan(weekStart, schedule) {
  return Array.from({ length: 7 }, (_, offset) => {
    const date = addDays(weekStart, offset);
    const existingDay = schedule.find((day) => day.date && isSameDate(day.date, date));

    return {
      date,
      tvShow1: existingDay?.tvShows[0] ?? null,
      tvShow2: existingDay?.tvShows[1] ?? null,
      movie: existingDay?.movies[0] ?? null
    };
  });
}

export function CreateSchedulePage({ schedule, onBack, onScheduleCreated }) {
  const [weekStart, setWeekStart] = useState(() =>
    mondayOf(schedule[0]?.date ?? new Date())
  );
  const [weekPlan, setWeekPlan] = useState(() => buildWeekPlan(weekStart, schedule));
  const [activeSlot, setActiveSlot] = useState(null);
  const [saveState, setSaveState] = useState("idle");

  function changeWeek(offsetDays) {
    const nextWeekStart = addDays(weekStart, offsetDays);
    setWeekStart(nextWeekStart);
    setWeekPlan(buildWeekPlan(nextWeekStart, schedule));
    setSaveState("idle");
  }

  function removeSlot(dayIndex, slot) {
    setWeekPlan((current) =>
      current.map((day, index) => (index === dayIndex ? { ...day, [slot]: null } : day))
    );
  }

  async function handleSave() {
    setSaveState("saving");

    const entries = weekPlan.flatMap((day) => {
      const date = toIsoDate(day.date);
      const dayEntries = [];

      if (day.tvShow1) dayEntries.push({ date, slotType: "TV_SHOW_PRIMARY", programId: day.tvShow1.id });
      if (day.tvShow2) dayEntries.push({ date, slotType: "TV_SHOW_SECONDARY", programId: day.tvShow2.id });
      if (day.movie) dayEntries.push({ date, slotType: "FEATURE_MOVIE", programId: day.movie.id });

      return dayEntries;
    });

    try {
      await saveSchedule({ weekStart: toIsoDate(weekStart), entries });
      setSaveState("idle");
      onScheduleCreated?.();
    } catch {
      setSaveState("error");
    }
  }

  const slotLabels = {
    tvShow1: { column: "TV Show", placeholder: "Add Show" },
    tvShow2: { column: "TV Show", placeholder: "Add Show" },
    movie: { column: "Movie", placeholder: "Add Movie" }
  };

  return (
    <section className="plan-week-panel">
      <header className="plan-week-heading-row">
        <h1>Plan your week</h1>

        <div className="plan-week-range-nav">
          <button type="button" onClick={() => changeWeek(-7)} aria-label="Previous week">
            ‹
          </button>
          <span>
            {formatShortDate(weekStart)} – {formatShortDate(addDays(weekStart, 7))}
          </span>
          <button type="button" onClick={() => changeWeek(7)} aria-label="Next week">
            ›
          </button>
        </div>

        <div className="plan-week-actions">
          {onBack && (
            <button type="button" className="plan-week-back" onClick={onBack}>
              ‹ Back
            </button>
          )}
          <button type="button" className="plan-week-generate">
            Generate Schedule
          </button>
          <button
            type="button"
            className="plan-week-save"
            onClick={handleSave}
            disabled={saveState === "saving"}
          >
            {saveState === "saving" ? "Saving…" : "Save Week"}
          </button>
        </div>
      </header>

      {saveState === "error" && (
        <p className="plan-week-save-error" role="alert">
          Couldn't save — this isn't wired up on the backend yet.
        </p>
      )}

      <div className="plan-week-table">
        <div className="plan-week-table-header">
          <span>Day</span>
          <span>TV Show</span>
          <span>TV Show</span>
          <span>Movie</span>
        </div>

        {weekPlan.map((day, dayIndex) => (
          <div className="plan-week-table-row" key={day.date.toISOString()}>
            <span className="plan-week-day-label">{formatDayLabel(day.date)}</span>

            {["tvShow1", "tvShow2", "movie"].map((slot) => (
              <ScheduleCell
                key={slot}
                program={day[slot]}
                placeholder={slotLabels[slot].placeholder}
                onAddClick={() =>
                  setActiveSlot({ dayIndex, slot, column: slotLabels[slot].column })
                }
                onSwitch={() =>
                  setActiveSlot({ dayIndex, slot, column: slotLabels[slot].column })
                }
                onRemove={() => removeSlot(dayIndex, slot)}
              />
            ))}
          </div>
        ))}
      </div>

      {activeSlot && (
        <SearchPlaceholderModal
          title={`Search for a ${activeSlot.column}`}
          onClose={() => setActiveSlot(null)}
        />
      )}
    </section>
  );
}
