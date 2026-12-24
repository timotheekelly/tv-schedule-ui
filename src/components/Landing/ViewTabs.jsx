import "./ViewTabs.css";

const VIEWS = [
  { id: "SCHEDULE", label: "Schedule" },
  { id: "PLAYLIST", label: "Playlist" },
  { id: "MY_LIST", label: "My List" },
  { id: "LIBRARY", label: "Library" }
];

export function ViewTabs({ activeView, onViewChange }) {
  return (
    <nav className="view-tabs" aria-label="View selector">
      {VIEWS.map((view) => (
        <button
          key={view.id}
          className={activeView === view.id ? "active" : ""}
          type="button"
          onClick={() => onViewChange(view.id)}
        >
          {view.label}
        </button>
      ))}
    </nav>
  );
}
