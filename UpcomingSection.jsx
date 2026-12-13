// Change the event date here; every card updates.
const EVENT_DATE = "3rd January 2026";

const icons = {
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="17" rx="3" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </>
  ),
  chip: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="3" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="3" />
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
    </>
  ),
};

const cards = [
  {
    variant: "feature",
    title: "Launch of BanoQabil 5.0",
    text: `The next evolution of our program, BanoQabil 5.0, will be officially launched on ${EVENT_DATE}. Get ready for a smarter, more impactful learning experience!`,
  },
  {
    variant: "side",
    icon: "calendar",
    title: "BanoQabil Comes to Teknofest Pakistan",
    text: `BanoQabil is all set to be part of Teknofest Pakistan! Join us on ${EVENT_DATE} at Expo Centre Karachi to experience the future of skill development and innovation.`,
  },
  {
    variant: "half",
    icon: "chip",
    title: "New AI-Powered Courses",
    text: `BanoQabil 5.0 brings cutting-edge AI-powered courses designed to equip you with the skills of tomorrow. Explore the future of learning starting ${EVENT_DATE}.`,
  },
  {
    variant: "half",
    icon: "briefcase",
    title: "BanoQabil Jobs Application Launch",
    text: `Looking for opportunities? The BanoQabil Jobs Application will be launched on ${EVENT_DATE}, opening doors to exciting career prospects.`,
  },
];
export default function UpcomingSection() {
  return (
    <section className="up">
      <div className="up-wrap">
        <header className="up-header">
          <span className="up-badge">
            <span className="up-dot" />
            Coming Soon
          </span>
          <h2 className="up-title">
            What's <span>Upcoming</span>
          </h2>
          <p className="up-sub">
            Exciting events and launches that will shape the future of tech education in Pakistan
          </p>
        </header>

        <div className="up-grid">
          {cards.map((card) => (
            <article
              key={card.title}
              className={`up-card up-card--${card.variant}`}
              tabIndex={0}
              aria-label={`${card.title}; focus or hover to flip for details`}
            >
              <div className="up-card-inner">
                <div className="up-card-face up-card-front">
                  {card.variant === "feature" ? (
                    <div className="up-big" aria-hidden="true">5.0</div>
                  ) : (
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--up-accent)"
                      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {icons[card.icon]}
                    </svg>
                  )}
                  <div className="up-body">
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                  </div>
                </div>
                <div className="up-card-face up-card-back" aria-hidden="true">
                  <span className="up-back-label">Coming up</span>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                  <span className="up-back-date">{EVENT_DATE}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
