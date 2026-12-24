import { getLoginUrl } from "../api/authApi";
import { AppHeader } from "../components/AppHeader";
import { TvAntennaIcon } from "../components/TvAntennaIcon";

import landingBanner from '../assets/landing-banner.jpg';

import "./LandingPage.css";

const FEATURES = [
  {
    number: "01",
    label: "The Schedule",
    heading: "A week worth looking forward to.",
    body: "Plan your television for the week ahead. Make Friday movie night, revisit an old sitcom over lunch or settle into a Sunday evening drama.",
    screenshotLabel: "Plan your week screenshot"
  },
  {
    number: "02",
    label: "Now Showing",
    heading: "Your very own TV guide.",
    body: "Sit down, open TeleWave and see what's on. No recommendations to sift through. Just the television you've chosen for yourself.",
    screenshotLabel: "Now Showing screenshot"
  },
  {
    number: "03",
    label: "Your Collection",
    heading: "All your favourites. One place.",
    body: "Build a personal library of films and television shows, regardless of which streaming service they're on.",
    screenshotLabel: "Library screenshot"
  },
  {
    number: "04",
    label: "Sit Back",
    heading: "Not sure what you're in the mood for?",
    body: "Generate a television lineup around a mood, genre, era or aesthetic. Discover something new without spending the evening searching for it.",
    screenshotLabel: "Create schedule screenshot"
  }
];

export function LandingPage() {
  return (
    <>
      <AppHeader user={null} />

      <main className="landing-page">
        <section className="landing-hero">
          <h1>What's on tonight?</h1>
          <p className="landing-hero-sub">Your evening, without the endless scroll.</p>
          <p className="landing-hero-body">
            Create your own television schedule from the films and shows you love. Give
            yourself something to look forward to.
          </p>

          <a className="landing-cta" href={getLoginUrl()}>
            Create Your Schedule
          </a>

          <p className="landing-tagline">Less browsing, more watching.</p>
        </section>

        <section className="landing-mission" id="mission">
          <div className="landing-mission-text">
            <h2>Watching television shouldn't be a chore.</h2>
            <p>
              Between the streaming services we pay for and their seemingly endless
              libraries, we spend far too much of our free time deciding how to spend it.
            </p>
            <p>TeleWave brings back the simplicity of switching on the television and seeing what's on.</p>
          </div>

          <div className="landing-mission-image" aria-hidden="true">
            <div className="landing-mission-image-placeholder" />
          </div>
        </section>

        <section className="landing-features" id="features">
          {FEATURES.map((feature, index) => (
            <div
              className={`landing-feature${index % 2 === 1 ? " landing-feature-reverse" : ""}`}
              key={feature.number}
            >
              <div className="landing-feature-text">
                <p className="landing-feature-eyebrow">
                  {feature.number} — {feature.label.toUpperCase()}
                </p>
                <h3>{feature.heading}</h3>
                <p>{feature.body}</p>
              </div>

              <div className="landing-feature-image" aria-hidden="true">
                <div className="landing-feature-image-placeholder" title={feature.screenshotLabel} />
              </div>
            </div>
          ))}
        </section>

        <section className="landing-photo-banner" aria-hidden="true">
          <img
            src={landingBanner}
            alt=""
            className="landing-photo-banner-image"
            loading="lazy"
          />
        </section>

        <section className="landing-final-cta">
          <span className="landing-final-cta-icon">
            <TvAntennaIcon />
          </span>

          <h2>Make an evening of it.</h2>
          <p>Put the kettle on. Get comfortable. You've already decided what's on tonight.</p>

          <a className="landing-cta" href={getLoginUrl()}>
            Create Your Schedule
          </a>

          <p className="landing-tagline">Less browsing, more watching.</p>
        </section>

        <footer className="landing-footer">
          <span className="landing-footer-brand">Telewave</span>
          <span className="landing-footer-links">About · Privacy · Contact</span>
        </footer>
      </main>
    </>
  );
}
