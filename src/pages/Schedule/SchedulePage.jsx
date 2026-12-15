import { useState } from "react";
import { ScheduleTvRow } from "../../components/Schedule/ScheduleTvRow";
import { FeaturedMovieCard } from "../../components/Schedule/FeaturedMovieCard";
import { formatDayLabel } from "../../utils/formatDate";
import "./SchedulePage.css";

export function SchedulePage({ schedule, onCreateSchedule }) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const isEmpty = schedule.length === 0;
  const selectedDay = schedule[selectedIndex];
  const formattedDate = selectedDay
    ? (selectedDay.date && formatDayLabel(selectedDay.date)) ?? selectedDay.dayLabel
    : null;

  function goToPrevDay() {
    setSelectedIndex((current) => (current - 1 + schedule.length) % schedule.length);
  }

  function goToNextDay() {
    setSelectedIndex((current) => (current + 1) % schedule.length);
  }

  return (
    <section className="schedule-panel">
      <header className="schedule-heading-row">
        <h2 className="schedule-heading">Now Showing</h2>

        {!isEmpty && (
          <div className="schedule-date-nav">
            <button type="button" onClick={goToPrevDay} aria-label="Previous day">
              ‹
            </button>
            <span className="schedule-date">{formattedDate}</span>
            <button type="button" onClick={goToNextDay} aria-label="Next day">
              ›
            </button>
          </div>
        )}
      </header>

      <div className="schedule-content">
        {isEmpty ? (
          <div className="empty-schedule">
            <svg
              className="empty-schedule-icon"
              viewBox="0 0 100 100"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              aria-hidden="true"
            >
              <rect x="4" y="4" width="92" height="92" rx="11" />
              <path d="M27 4v92M73 4v92M4 50h92M4 27h23m46 0h23M4 73h23m46 0h23" />
            </svg>

            <p>You have nothing scheduled, let's fix that …</p>

            <button type="button" onClick={onCreateSchedule}>
              Create Schedule
            </button>
          </div>
        ) : (
          <div className="schedule-day-layout">
            <div className="schedule-tv-column">
              {selectedDay.tvShows.map((program) => (
                <ScheduleTvRow key={program.id} program={program} />
              ))}
            </div>

            <div className="schedule-movie-column">
              {selectedDay.movies[0] && <FeaturedMovieCard program={selectedDay.movies[0]} />}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
