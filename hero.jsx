
import banoLogo from "./assets/download.jpg";
import alkhidmatLogo from "./assets/download.png";
import heroImage from "./assets/person_cropped.png";
import { NEXT_INTAKE_AT, useCountdown } from "./script";

function Hero() {
  const countdown = useCountdown(NEXT_INTAKE_AT);
  const registrationOpen = countdown?.isComplete ?? false;
  const countdownValues = countdown ?? {
    days: null,
    hours: null,
    minutes: null,
    seconds: null,
  };

  return (
    <>
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-logos">
            <img src={banoLogo} alt="Bano Qabil" />
            <img src={alkhidmatLogo} alt="Alkhidmat" />
          </div>

          <h1>
            Empowering
            <span>A new era</span>
          </h1>

          <p>
            Empowering Pakistani Youth with world-class
            IT education and training programs to build
            a brighter digital future.
          </p>

          <div className="hero-actions">
            {registrationOpen ? (
              <a className="hero-register" href="#register">Register now</a>
            ) : (
              <button className="hero-register" type="button" disabled>
                Registration opens soon
              </button>
            )}
            <a className="hero-courses" href="#courses">View courses</a>
          </div>

          <div className="hero-meta">
            <span className="hero-meta-intake">
              Next intake:
              <span
                className="intake-countdown-inline"
                role="timer"
                aria-label="Countdown to the next intake; date to be announced"
                title="Countdown begins when the next intake date is announced"
              >
                {[
                  ["d", countdownValues.days],
                  ["h", countdownValues.hours],
                  ["m", countdownValues.minutes],
                  ["s", countdownValues.seconds],
                ].map(([unit, value]) => (
                  <span className="countdown-compact-unit" key={unit}>
                    {value === null ? "--" : String(value).padStart(2, "0")}
                    <small>{unit}</small>
                  </span>
                ))}
              </span>
            </span>
            <span>Application deadline: to be announced</span>
            <span>Refundable deposit: PKR 3,000</span>
          </div>
        </div>

        <div className="hero-images" aria-label="Bano Qabil students">
          <img
            src={heroImage}
            className="person-image"
            alt="Bano Qabil students and leadership"
          />
        </div>
      </section>

      <section className="impact-section" id="about">
        <div className="impact-heading">
          <div className="impact-label">Our Impact in Numbers</div>
          <h2>Transforming Lives Through <span>Education</span></h2>
          <p>Join thousands who have already started their journey to success</p>
        </div>

        <div className="impact-stats">
          <article className="impact-card">
            <strong>75,000+</strong>
            <span>Students Trained</span>
          </article>
          <article className="impact-card">
            <strong>50+</strong>
            <span>Active Facilities</span>
          </article>
          <article className="impact-card">
            <strong>06</strong>
            <span>Incubation Centres</span>
          </article>
          <article className="impact-card">
            <strong>29</strong>
            <span>High Tech Courses</span>
          </article>
          <article className="impact-card">
            <strong>100K+</strong>
            <span>Registered Tech Employee</span>
          </article>
        </div>
      </section>
    </>
  );
}

export default Hero;