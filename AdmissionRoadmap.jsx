const steps = [
  { title: "Registration", text: "Online or at designated centers" },
  { title: "Aptitude Test", text: "Basic English, logical reasoning, math, and course-related questions" },
  { title: "Interview", text: "Assess interest, motivation, and commitment" },
  { title: "Security Deposit", text: "PKR 3,000 refundable deposit", note: "Refundable — you get this back" },
  { title: "Campus Selection", text: "Choose your nearest campus and feasible time slot" },
  { title: "Class Commencement", text: "Regular batch classes start" },
  { title: "Examination", text: "Quizzes, assignments, projects, and final exams" },
  { title: "Certification", text: "Official certificate awarded at annual convocation", final: true },
];

export default function AdmissionRoadmap({ startHref = "#register" }) {
  return (
    <section className="rm">
      <div className="rm-wrap">
        <header className="rm-header">
          <span className="rm-badge">
            <span className="rm-dot" />
            Your Path to Success
          </span>
          <h2 className="rm-title">
            Admission <span>Roadmap</span>
          </h2>
          <p className="rm-sub">Follow our structured 8-step process to kickstart your tech career journey</p>
        </header>

        <ol className="rm-track" aria-label="Steps at a glance">
          {steps.map((s) => (
            <li key={s.title}>{s.title}</li>
          ))}
        </ol>

        <ol className="rm-grid">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className={s.final ? "rm-card rm-card--final" : "rm-card"}
              tabIndex={0}
              aria-label={`Step ${i + 1}: ${s.title}; focus or hover to flip for details`}
            >
              <div className="rm-card-inner">
                <div className="rm-card-face rm-card-front">
                  <span className="rm-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <div className="rm-body">
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    {s.note && <span className="rm-note">{s.note}</span>}
                  </div>
                </div>
                <div className="rm-card-face rm-card-back" aria-hidden="true">
                  <span className="rm-back-step">Admission step {String(i + 1).padStart(2, "0")}</span>
                  <div className="rm-body">
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    {s.note && <span className="rm-note">{s.note}</span>}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="rm-cta">
          <p>Ready to begin your transformation?</p>
          <a className="rm-btn" href={startHref}>Start Your Journey →</a>
        </div>
      </div>
    </section>
  );
}
