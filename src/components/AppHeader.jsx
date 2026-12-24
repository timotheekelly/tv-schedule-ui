import { useEffect, useRef, useState } from "react";
import { ViewTabs } from "./Landing/ViewTabs";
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

function ProfileMenu({ displayName, pictureUrl, onViewChange, onLogout, signingOut }) {
  const [open, setOpen] = useState(false);
  const container = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    if (!open) return;

    function closeOutside(event) {
      if (!container.current?.contains(event.target)) setOpen(false);
    }

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  function closeMenu() {
    setOpen(false);
    trigger.current.focus();
  }

  return (
    <div
      className="profile-menu"
      ref={container}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) closeMenu();
      }}
    >
      <button
        ref={trigger}
        type="button"
        className="user-panel"
        aria-label={`Profile for ${displayName}`}
        aria-expanded={open}
        aria-controls="profile-options"
        onClick={() => setOpen(!open)}
      >
        <span className="user-avatar">
          {pictureUrl ? (
            <img src={pictureUrl} alt="" referrerPolicy="no-referrer" />
          ) : (
            <UserIcon />
          )}
        </span>
        <span className="user-name">{displayName}</span>
      </button>

      <div id="profile-options" className="profile-options" hidden={!open}>
        <button type="button" onClick={() => {
          closeMenu();
          onViewChange("ACCOUNT");
        }}>
          Account
        </button>
        <button type="button" disabled={signingOut} onClick={() => {
          closeMenu();
          onLogout();
        }}>
          {signingOut ? "Signing out…" : "Sign out"}
        </button>
      </div>
    </div>
  );
}

export function AppHeader({ activeView, onViewChange, displayName, user, onLogout, signingOut }) {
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

              <ProfileMenu
                displayName={displayName}
                pictureUrl={user.picture ?? user.pictureUrl}
                onViewChange={onViewChange}
                onLogout={onLogout}
                signingOut={signingOut}
              />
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
