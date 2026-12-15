import { toProgramCard } from "./programMapper";

const DAY_OFFSETS = {
  MONDAY: 0,
  TUESDAY: 1,
  WEDNESDAY: 2,
  THURSDAY: 3,
  FRIDAY: 4,
  SATURDAY: 5,
  SUNDAY: 6
};

// GET /api/schedules now returns a single schedule (or null) rather than a
// list of 7 days, with a flat list of day-tagged entries. This groups those
// entries back into a per-day view the UI can page through.
export function toWeeklySchedule(scheduleResponse) {
  if (!scheduleResponse?.entries?.length) return [];

  const entriesByDay = new Map();

  for (const entry of scheduleResponse.entries) {
    if (!entry.content) continue;

    if (!entriesByDay.has(entry.day)) {
      entriesByDay.set(entry.day, []);
    }

    entriesByDay.get(entry.day).push(entry);
  }

  const weekStart = scheduleResponse.weekStart
    ? new Date(`${scheduleResponse.weekStart}T00:00:00`)
    : null;

  return Array.from(entriesByDay.entries())
    .map(([day, entries]) => {
      const movies = entries
        .filter((entry) => entry.slotType === "FEATURE_MOVIE")
        .map((entry) => toProgramCard(entry.content));

      const tvShows = entries
        .filter((entry) => entry.slotType !== "FEATURE_MOVIE")
        .map((entry) => toProgramCard(entry.content));

      return {
        day,
        dayLabel: toDayLabel(day),
        date: weekStart ? addDays(weekStart, DAY_OFFSETS[day] ?? 0) : null,
        movies,
        tvShows
      };
    })
    .sort((a, b) => (DAY_OFFSETS[a.day] ?? 0) - (DAY_OFFSETS[b.day] ?? 0));
}

function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function toDayLabel(day) {
  switch (day) {
    case "MONDAY":
      return "Monday";
    case "TUESDAY":
      return "Tuesday";
    case "WEDNESDAY":
      return "Wednesday";
    case "THURSDAY":
      return "Thursday";
    case "FRIDAY":
      return "Friday";
    case "SATURDAY":
      return "Saturday";
    case "SUNDAY":
      return "Sunday";
    default:
      return day;
  }
}
