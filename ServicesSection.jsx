import SectionHeading from './SectionHeading.jsx';
import ServiceCard from './ServiceCard.jsx';
import { services } from '../data/services.js';

export default function ServicesSection() {
  return (
    <section className="section services-section" id="services" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading
          index={5}
          eyebrow="Our Services"
          titleId="services-title"
          title="What We"
          highlight="Offer"
          text="Comprehensive solutions to transform you from a learner to a professional."
        />

        <div className="card-grid">
          {services.map((item, i) => (
            <ServiceCard key={item.id} item={item} index={i + 6} />
          ))}
        </div>
      </div>
    </section>
  );
}
