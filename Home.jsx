import "../styles/home.css";
import Hero from "../compounds/hero";

// Put your images in public/images/ using these file names
const img = (name) => `/images/${name}`;

const stats = [
  ["75,000+", "Students Trained"],
  ["50+", "Active Facilities"],
  ["06", "Incubation Centres"],
  ["29", "High Tech Courses"],
  ["100K+", "Registered Tech Employee"],
];

const services = [
  ["service1.jpg", "Advanced IT Training", "Master the digital landscape with our industry-aligned curriculum."],
  ["service2.jpg", "Strategic Incubation Centre", "Transition from student to professional through hands-on project execution."],
  ["service3.jpg", "Dedicated Job Portal", "We don't just train; we connect. Access exclusive job openings and freelance opportunities."],
];

const news = [
  ["news1.jpg", "Announcements", "1 August 2026", "Registration Open for BanoQabil 5.0 Fall Session"],
  ["news2.jpg", "Events", "20 July 2026", "BanoQabil 4th Annual Convocation"],
  ["news3.jpg", "Partnerships", "4 May 2026", "Alibaba Cloud and Alkhidmat Foundation Pakistan Sign MoU"],
];

const upcoming = [
  ["📅", "BanoQabil Comes to Teknofest Pakistan", "BanoQabil is all set to be part of Teknofest Pakistan! Join us on 3rd January 2026 at Expo Centre Karachi to experience the future of skill development and innovation."],
  ["✨", "Launch of BanoQabil 5.0", "The next evolution of our program, BanoQabil 5.0, will be officially launched on 3rd January 2026. Get ready for a smarter, more impactful learning experience!"],
  ["🧠", "New AI-Powered Courses", "BanoQabil 5.0 brings cutting-edge AI-powered courses designed to equip you with the skills of tomorrow, starting 3rd January 2026."],
  ["💼", "BanoQabil Jobs Application Launch", "The BanoQabil Jobs Application will be launched on 3rd January 2026, opening doors to exciting career prospects."],
];

const stories = [
  ["story1.jpg", "4:45", "Empowered Through Education: Real Impact", "See the real-world impact of free IT education on Pakistani youth."],
  ["story2.jpg", "6:15", "Breaking Barriers: A Journey of Empowerment", "Discover how Bano Qabil helped unlock new opportunities and career growth."],
  ["story3.jpg", "5:30", "From Zero to Hero: A Bano Qabil Success Story", "Watch how our student transformed their career through Bano Qabil's IT training."],
];

const steps = [
  ["Registration", "Online or at designated centers"],
  ["Aptitude Test", "Basic English, logical reasoning, math, and course-related questions"],
  ["Interview", "Assess interest, motivation, and commitment"],
  ["Security Deposit", "PKR 3,000 refundable deposit"],
  ["Campus Selection", "Choose your nearest campus and feasible time slot"],
  ["Class Commencement", "Regular batch classes start"],
  ["Examination", "Quizzes, assignments, projects, and final exams"],
  ["Certification", "Official certificate awarded at annual convocation"],
];

const certs = [
  ["lrn.png", "LRN", "Learning Resource Network"],
  ["sbte.png", "SBTE", "Sindh Board of Technical Education"],
  ["sdc.png", "SDC", "Skills Development Council"],
];

const partners = ["partner.png", "lrn.png", "sbte.png", "sdc.png", "ubl.png"];

function Heading({ tag, title, accent, sub }) {
  return (
    <div className="heading">
      {tag && <span className="tag">{tag}</span>}
      <h2>{title} <em>{accent}</em></h2>
      <p>{sub}</p>
    </div>
  );
}

export default function Home({ onNavigate = () => {} }) {
  return (
    <>
      <Hero
        logoLeft={img("banoqabil-logo.png")}
        logoRight={img("alkhidmat-logo.png")}
        personImage={img("hero.jpg")}
        onRegister={() => onNavigate("students")}
        onGetStarted={() => onNavigate("courses")}
      />

      <section className="section dark">
        <Heading
          tag="Our Impact in Numbers"
          title="Transforming Lives Through"
          accent="Education"
          sub="Join thousands who have already started their journey to success"
        />
        <div className="grid five">
          {stats.map(([num, label]) => (
            <div className="box" key={label}>
              <strong>{num}</strong>
              <p>{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section light">
        <Heading
          tag="Our Services"
          title="What We"
          accent="Offer"
          sub="Comprehensive solutions to transform you from a learner to a professional"
        />
        <div className="grid three">
          {services.map(([pic, title, text], i) => (
            <article className="card" key={title}>
              <span className="badge">0{i + 1}</span>
              <img src={img(pic)} alt={title} />
              <div><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <Heading
          tag="Latest Updates"
          title="News &"
          accent="Announcements"
          sub="Stay updated with the latest news, achievements, and developments from Bano Qabil"
        />
        <div className="grid three">
          {news.map(([pic, type, date, title]) => (
            <article className="card" key={title}>
              <span className="badge teal">{type}</span>
              <img src={img(pic)} alt={title} />
              <div><small>📅 {date}</small><h3>{title}</h3></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section dark">
        <Heading
          tag="Coming Soon"
          title="What's"
          accent="Upcoming"
          sub="Exciting events and launches that will shape the future of tech education in Pakistan"
        />
        <div className="grid two">
          {upcoming.map(([icon, title, text]) => (
            <div className="box" key={title}>
              <span className="icon">{icon}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section light">
        <Heading
          title="Success Stories For Bano Qabil"
          sub="Real Stories. Real Impact. Real Transformations."
        />
        <div className="grid three">
          {stories.map(([pic, time, title, text]) => (
            <article className="card" key={title}>
              <div className="video">
                <img src={img(pic)} alt={title} />
                <button aria-label={`Play ${title}`}>▶</button>
                <span>{time}</span>
              </div>
              <div><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section dark">
        <Heading
          tag="Your Path to Success"
          title="Admission"
          accent="Roadmap"
          sub="Follow our structured 8-step process to kickstart your tech career journey"
        />
        <div className="box roadmap">
          {steps.map(([title]) => <span key={title}>{title}</span>)}
        </div>
        <div className="grid two">
          {steps.map(([title, text], i) => (
            <div className="box step" key={title}>
              <b>{i + 1}</b>
              <h3>{title}</h3>
              <p>{text}</p>
              {i === 3 && <span className="refund">Refundable — you get this back</span>}
            </div>
          ))}
        </div>
        <p className="ready">Ready to begin your transformation?</p>
        <button className="btn">Start Your Journey ›</button>
      </section>

      <section className="section light">
        <Heading
          tag="Recognized Excellence"
          title="Certifications &"
          accent="Accreditation"
          sub="Our programs are certified and accredited by leading educational bodies, ensuring you receive industry-recognized qualifications"
        />
        <div className="grid three">
          {certs.map(([pic, short, full]) => (
            <div className="card cert" key={short}>
              <img src={img(pic)} alt={short} />
              <h3>{short}</h3>
              <p>{full}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section dark">
        <Heading
          tag="Trusted By"
          title="Our"
          accent="Partners"
          sub="Collaborating with leading organizations to provide the best opportunities for our students"
        />
        <div className="grid five">
          {partners.map((p) => (
            <div className="partner" key={p}><img src={img(p)} alt="Partner" /></div>
          ))}
        </div>
      </section>

      <section className="section cta">
        <h2>Ready to Transform Your Future?</h2>
        <p>Join thousands of students already learning with Bano Qabil and start your journey in tech today.</p>
        <button className="btn white">Get Started Today</button>
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("about");
          }}
        >
          Learn More
        </a>
      </section>

      <button className="chat" aria-label="Open chat">🤖</button>
    </>
  );
}
