import React from "react";

const HERO_STYLES = `
  .bq-hero {
    position: relative;
    overflow: hidden;
    background: var(--bg);
    border-bottom: 1px solid var(--border);
  }

  .bq-hero-inner {
    max-width: 1320px;
    margin: 0 auto;
    padding: 2.5rem 1.5rem;
    display: grid;
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1.15fr);
    align-items: center;
    gap: 2.25rem;
    position: relative;
    z-index: 1;
  }

  .bq-hero-left {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1.15rem;
  }

  .bq-hero-logos {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    flex-wrap: wrap;
  }

  .bq-hero-logo {
    height: 68px;
    width: auto;
    max-width: 180px;
    object-fit: contain;
    border-radius: 10px;
    background: var(--surface);
    border: 1px solid var(--border);
    padding: 0.35rem 0.6rem;
    box-shadow: var(--shadow);
  }

  .bq-hero-title {
    font-size: clamp(2.2rem, 4.4vw, 3.6rem);
    font-weight: 700;
    line-height: 1.08;
    letter-spacing: -0.02em;
    color: var(--text);
  }

  .bq-hero-title span {
    display: block;
    color: var(--accent);
  }

  .bq-hero-sub {
    max-width: 540px;
    font-size: 1.05rem;
    color: var(--text-muted);
  }

  .bq-hero-actions {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    flex-wrap: wrap;
    margin-top: 0.35rem;
  }

  .bq-hero-btn-primary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.78rem 1.55rem;
    border-radius: 10px;
    border: none;
    background: var(--accent);
    color: #ffffff;
    font-weight: 700;
    font-size: 0.98rem;
    text-decoration: none;
    cursor: pointer;
    box-shadow: var(--shadow);
    transition: background-color 0.18s ease, transform 0.15s ease;
  }

  .bq-hero-btn-primary:hover {
    background: var(--accent-dark);
    transform: translateY(-1px);
  }

  .bq-hero-btn-secondary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.76rem 1.45rem;
    border-radius: 10px;
    border: 1.5px solid var(--accent);
    background: var(--surface);
    color: var(--accent);
    font-weight: 700;
    font-size: 0.98rem;
    text-decoration: none;
    cursor: pointer;
    transition: background-color 0.18s ease, color 0.18s ease;
  }

  .bq-hero-btn-secondary:hover {
    background: var(--bg-soft);
  }

  .bq-hero-right {
    position: relative;
    display: flex;
    justify-content: flex-end;
  }

  .bq-hero-frame {
    width: 100%;
    border-radius: 28px 0 0 28px;
    overflow: hidden;
    border: 3px solid var(--accent);
    border-right: none;
    background: var(--bg-soft);
    box-shadow: var(--shadow);
  }

  .bq-hero-frame img {
    width: 100%;
    height: clamp(320px, 46vw, 500px);
    object-fit: cover;
    object-position: center top;
    display: block;
  }

  @media (max-width: 960px) {
    .bq-hero-inner {
      grid-template-columns: 1fr;
      padding: 2rem 1.25rem;
    }

    .bq-hero-frame {
      border-radius: 20px;
      border-right: 3px solid var(--accent);
    }
  }
`;

export default function Hero({
  onRegister = () => {},
  onGetStarted = () => {},
  logoLeft = "/images/banoqabil-logo.png",
  logoRight = "/images/alkhidmat-logo.png",
  personImage = "/images/hero.jpg",
}) {
  return (
    <section className="bq-hero" aria-label="Hero">
      <style>{HERO_STYLES}</style>

      <div className="bq-hero-inner">
        <div className="bq-hero-left">
          <div className="bq-hero-logos">
            <img src={logoLeft} alt="Bano Qabil logo" className="bq-hero-logo" />
            <img src={logoRight} alt="Alkhidmat logo" className="bq-hero-logo" />
          </div>

          <h1 className="bq-hero-title">
            Empowering
            <span>A new era</span>
          </h1>

          <p className="bq-hero-sub">
            Empowering Pakistani Youth with world-class IT education and training
            programs to build a brighter digital future.
          </p>

          <div className="bq-hero-actions">
            <button
              type="button"
              className="bq-hero-btn-primary"
              onClick={onRegister}
            >
              Register
            </button>
            <button
              type="button"
              className="bq-hero-btn-secondary"
              onClick={onGetStarted}
            >
              Get Started
            </button>
          </div>
        </div>

        <div className="bq-hero-right">
          <div className="bq-hero-frame">
            <img src={personImage} alt="Bano Qabil leader and students" />
          </div>
        </div>
      </div>
    </section>
  );
}
