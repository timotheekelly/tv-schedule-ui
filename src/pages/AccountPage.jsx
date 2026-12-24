import "./AccountPage.css";

export function AccountPage({ displayName, onLogout, signingOut }) {
  return (
    <section className="status-panel account-page">
      <h2>{displayName}</h2>
      <button type="button" onClick={onLogout} disabled={signingOut}>
        {signingOut ? "Signing out…" : "Sign out"}
      </button>
    </section>
  );
}
