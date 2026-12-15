import "./SearchPlaceholderModal.css";

export function SearchPlaceholderModal({ title, onClose }) {
  return (
    <div className="search-modal-overlay" onClick={onClose}>
      <div className="search-modal" onClick={(event) => event.stopPropagation()}>
        <div className="search-modal-header">
          <h3>{title}</h3>
          <button type="button" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <input type="text" placeholder="Search for a title..." disabled />

        <p className="search-modal-note">Search isn't connected yet — coming soon.</p>
      </div>
    </div>
  );
}
