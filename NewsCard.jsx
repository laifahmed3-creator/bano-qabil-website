import Reveal from './Reveal.jsx';
import { CalendarIcon, ArrowRightIcon } from './Icons.jsx';

export default function NewsCard({ item, index }) {
  return (
    <Reveal
      as="article"
      className="card news-card"
      index={index}
      tabIndex={0}
      aria-label={`${item.title}; hover or focus to flip for details`}
    >
      <div className="card-inner">
        <div className="card-face card-front">
          <div className="card-media">
            <img src={item.image} width={item.width} height={item.height} loading="lazy" alt={item.alt} />
            <span className="tag">{item.tag}</span>
          </div>
          <div className="card-body">
            <p className="date">
              <CalendarIcon />
              <time dateTime={item.dateISO}>{item.dateLabel}</time>
            </p>
            <h2>{item.title}</h2>
            <p className="excerpt">{item.excerpt}</p>
            <a className="text-link" href={item.href}>
              View More News
              <ArrowRightIcon />
            </a>
          </div>
        </div>
        <div className="card-face card-back" aria-hidden="true">
          <span className="card-back-label">Latest update</span>
          <h2>{item.title}</h2>
          <p>{item.excerpt}</p>
          <span className="card-back-date">{item.dateLabel}</span>
          <a className="text-link" href={item.href} tabIndex={-1}>
            View More News
            <ArrowRightIcon />
          </a>
        </div>
      </div>
    </Reveal>
  );
}
