import Reveal from './Reveal.jsx';
import { GraduationIcon, ArrowRightIcon } from './Icons.jsx';

export default function CtaBanner() {
  return (
    <section className="cta-section" id="register" aria-labelledby="cta-title">
      <div className="container">
        <Reveal className="cta-banner" index={9}>
          <GraduationIcon />
          <div className="cta-text">
            <h2 id="cta-title">Join Bano Qabil Today</h2>
            <p>Learn • Grow • Excel</p>
          </div>
          <a className="btn btn-light" href="#register">
            Register Now
            <ArrowRightIcon />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
