import Reveal from './Reveal.jsx';
import { ArrowRightIcon } from './Icons.jsx';

export default function ServiceCard({ item, index }) {
  return (
    <Reveal
      as="article"
      className="card service-card"
      index={index}
      tabIndex={0}
      aria-label={`${item.title}; hover or focus to flip for details`}
    >
      <div className="card-inner">
        <div className="card-face card-front">
          <div className="card-media">
            <img src={item.image} width={item.width} height={item.height} loading="lazy" alt={item.alt} />
            <span className="number" aria-hidden="true">
              {item.number}
            </span>
          </div>
          <div className="card-body">
            <h3>{item.title}</h3>
            <p className="excerpt">{item.text}</p>
            <a className="text-link" href={item.href}>
              Learn More
              <ArrowRightIcon />
            </a>
          </div>
        </div>
        <div className="card-face card-back" aria-hidden="true">
          <span className="card-back-label">Bano Qabil service</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <a className="text-link" href={item.href} tabIndex={-1}>
            Learn More
            <ArrowRightIcon />
          </a>
        </div>
      </div>
    </Reveal>
  );
}
