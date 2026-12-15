import { ViewTabs } from "./ViewTabs";
import { TvAntennaIcon } from "./TvAntennaIcon";
import { getLoginUrl } from "../api/authApi";
import "./AppHeader.css";

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4.4 3.6-7 8-7s8 2.6 8 7" />
    </svg>
  );
}

export function AppHeader({ activeView, onViewChange, user, onLogout }) {
  const displayName = user?.name ?? user?.displayName ?? "Account";
  const pictureUrl = user?.picture ?? user?.pictureUrl ?? null;

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <div className="brand">
          <span className="brand-badge">
            <TvAntennaIcon />
          </span>
          <h1 className="brand-wordmark">Telewave</h1>
        </div>

        <div className="site-header-right">
          {user ? (
            <>
              <ViewTabs activeView={activeView} onViewChange={onViewChange} />

              <button type="button" className="user-panel" onClick={onLogout} title="Sign out">
                <span className="user-avatar">
                  {pictureUrl ? (
                    <img src={pictureUrl} alt="" referrerPolicy="no-referrer" />
                  ) : (
                    <UserIcon />
                  )}
                </span>
                <span className="user-name">{displayName}</span>
              </button>
            </>
          ) : (
            <>
              <nav className="public-nav" aria-label="Site sections">
                <a href="#mission">Our Mission</a>
                <a href="#features">Features</a>
              </nav>

              <a href={getLoginUrl()} className="user-panel">
                <span className="user-avatar">
                  <UserIcon />
                </span>
                <span className="user-name">Sign in</span>
              </a>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
