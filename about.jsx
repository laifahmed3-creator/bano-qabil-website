import "../styles/about.css";
const MISSION_PARAGRAPHS = [
  "Bano Qabil is a flagship initiative by Alkhidmat Foundation Pakistan, launched with the vision of empowering Pakistani youth with modern technology skills. As one of the largest IT scholarship programs in the country, we are committed to bridging the digital divide and creating equal opportunities for all.",
  "We believe that education is the key to breaking the cycle of poverty and creating opportunities for personal and professional growth. Through our comprehensive, industry-aligned curriculum, we provide 100% free IT training to deserving students across Pakistan, regardless of their financial background or social standing.",
  "Our programs cover cutting-edge technologies including Web Development, Mobile App Development, Artificial Intelligence, Data Science, Digital Marketing, Cybersecurity, and Entrepreneurship. We focus on practical, hands-on learning that prepares students for real-world challenges in the modern workforce.",
  "Beyond technical skills, Bano Qabil nurtures values of resilience, integrity, and community responsibility. We are building a skilled, self-reliant generation that will shape Pakistan's future in the global tech landscape.",
];

const CORE_VALUES = [
  {
    icon: "👥",
    title: "Accessibility",
    text: "We ensure quality IT education is accessible to everyone, regardless of their financial background. Our doors are open to women and underprivileged students with full support to excel in the modern workforce.",
  },
  {
    icon: "✅",
    title: "Excellence",
    text: "We maintain the highest standards in our curriculum, instructors, and learning resources. Our dedicated mentors bring together expertise and passion to deliver world-class education.",
  },
  {
    icon: "💡",
    title: "Innovation",
    text: "We constantly update our courses to match the latest industry trends and technological advancements. From AI to cybersecurity, we prepare students for tomorrow's challenges.",
  },
  {
    icon: "📈",
    title: "Impact",
    text: "We measure success by the positive transformation we bring to our students' lives and careers. Each graduate represents a step toward building a skilled, confident, and capable Pakistan.",
  },
];

const LEADERS = [
  {
    name: "Hafiz Naeem ur Rehman",
    role: "Patron-in-Chief, Bano Qabil Pakistan",
    image: "/images/patron.jpg",
    message: [
      'As we stand on the brink of a new era, the "Bano Qabil" initiative shines as a beacon of hope and empowerment for the youth of Pakistan. Launched by the Alkhidmat Foundation Pakistan, this program opens doors to advanced technical education, providing free access to in-demand IT skills, business training, and vocational courses. It is a powerful tool for transforming lives by helping our young generation build prosperous futures, regardless of background or financial standing.',
      "This initiative, one of the largest IT scholarship programs in the country, emphasizes skill development across fields like web development, digital marketing, and cybersecurity. It also focuses on inclusivity, welcoming women and underprivileged students with the resources and support to excel in the modern workforce.",
      "I encourage each of you to explore this impactful program, which is more than just a series of courses; it is a movement for social and economic change, equipping Pakistan's youth to thrive in a competitive, tech-driven world. Together, let us support Bano Qabil's mission to build a skilled, self-reliant generation that will shape our nation's future.",
    ],
  },
  {
    name: "Mr. Naveed Ali Baig",
    role: "Chairman, Bano Qabil Pakistan",
    image: "/images/chairman.jpg",
    message: [
      "In a world where technology and skills define the future, Bano Qabil is our response to empowering Pakistan's youth to become self-sufficient, innovative, and capable of contributing meaningfully to society. At Alkhidmat Foundation Pakistan, we recognize the immense potential within our young people. This initiative equips them with cutting-edge skills in fields like IT, digital marketing, and entrepreneurship, preparing them for a world that demands expertise and adaptability.",
      "The Bano Qabil program is more than a set of courses; it is a journey of transformation. By offering fully-funded, advanced training, we're not only fostering technical skills but also nurturing the values of resilience, integrity, and community responsibility. This program brings together the brightest minds and dedicated mentors to unlock opportunities and create pathways that lead to personal and national growth.",
      "I invite everyone to support and celebrate this journey with us. Together, we are not just teaching skills; we are laying the groundwork for a skilled, confident, and capable Pakistan.",
    ],
  },
];

function SectionHeading({ tag, title, accent, subtitle }) {
  return (
    <div className="about-heading">
      {tag && <span className="about-tag">{tag}</span>}
      <h2>
        {title} {accent && <em>{accent}</em>}
      </h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

export default function About() {
  return (
    <main className="about-page">
      <section className="about-section about-hero">
        <span className="about-tag">Alkhidmat Foundation Pakistan Initiative</span>
        <h1>About Bano Qabil</h1>
        <h3>Empowering Pakistani Youth Through Education</h3>
        <p>
          Pakistan&apos;s largest free IT training initiative, transforming lives
          through technology education and skills development
        </p>
      </section>

      <section className="about-section">
        <div className="about-panel about-mission">
          <h2>⚡ Our Mission</h2>
          {MISSION_PARAGRAPHS.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="about-section about-surface-band">
        <SectionHeading
          tag="What We Stand For"
          title="Our Core"
          accent="Values"
        />
        <div className="about-values-grid">
          {CORE_VALUES.map(({ icon, title, text }) => (
            <article className="about-value-card" key={title}>
              <span className="about-value-icon" aria-hidden="true">
                {icon}
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section">
        <SectionHeading
          tag="Words from Leadership"
          title="Messages from Our"
          accent="Leaders"
          subtitle="Insights and vision from those who guide our mission"
        />
        <div className="about-leaders-list">
          {LEADERS.map(({ name, role, image, message }) => (
            <article className="about-panel about-leader" key={name}>
              <img src={image} alt={name} className="about-leader-img" />
              <div className="about-leader-body">
                <h3>{name}</h3>
                <h4>{role}</h4>
                <blockquote className="about-quote">
                  {message.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </blockquote>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section">
        <div className="about-join">
          <h2>Join Our Community</h2>
          <p>
            Be part of Pakistan&apos;s largest free IT training initiative and
            start your journey toward a successful tech career
          </p>
          <div className="about-join-actions">
            <button type="button" className="about-btn primary">
              Get in Touch
            </button>
            <button type="button" className="about-btn ghost">
              Explore Courses
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}