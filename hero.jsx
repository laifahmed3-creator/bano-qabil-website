
import { useEffect, useRef, useState } from "react";
import heroImage from "./assets/7d040b5c-6edc-4965-b409-bd80f62fe586.png";
import { NEXT_INTAKE_AT, useCountdown } from "./script";

const impactStats = [
  { value: 75000, suffix: "+", label: "Students Trained" },
  { value: 50, suffix: "+", label: "Active Facilities" },
  { value: 6, padDigits: 2, label: "Incubation Centres" },
  { value: 29, label: "High Tech Courses" },
  { value: 100000, compactThousands: true, label: "Registered Tech Employee" },
];

function formatImpactCount(count, { suffix = "", padDigits = 1, compactThousands = false }) {
  if (compactThousands) return `${Math.floor(count / 1000)}K+`;
  return `${Math.floor(count).toLocaleString("en-US").padStart(padDigits, "0")}${suffix}`;
}

function ImpactCounter({ value, suffix, padDigits, compactThousands }) {
  const counterRef = useRef(null);
  const [count, setCount] = useState(0);
  const formatOptions = { suffix, padDigits, compactThousands };

  useEffect(() => {
    const counter = counterRef.current;
    if (!counter) return undefined;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
      || typeof IntersectionObserver === "undefined"
    ) {
      setCount(value);
      return undefined;
    }

    let animationFrame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;

      observer.disconnect();
      const startTime = performance.now();
      const duration = 1600;

      const updateCount = (time) => {
        const progress = Math.min((time - startTime) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(value * easedProgress));

        if (progress < 1) {
          animationFrame = requestAnimationFrame(updateCount);
        } else {
          setCount(value);
        }
      };

      animationFrame = requestAnimationFrame(updateCount);
    }, { threshold: 0.35 });

    observer.observe(counter);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [value]);

  return (
    <strong ref={counterRef} aria-label={formatImpactCount(value, formatOptions)}>
      {formatImpactCount(count, formatOptions)}
    </strong>
  );
}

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
            <span>Bano Qabil</span>
            <span>Alkhidmat</span>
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
          {impactStats.map((stat) => (
            <article className="impact-card" key={stat.label}>
              <ImpactCounter
                value={stat.value}
                suffix={stat.suffix}
                padDigits={stat.padDigits}
                compactThousands={stat.compactThousands}
              />
              <span>{stat.label}</span>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default Hero;