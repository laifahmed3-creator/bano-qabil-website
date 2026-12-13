import SectionHeading from './SectionHeading.jsx';
import NewsCard from './NewsCard.jsx';
import Reveal from './Reveal.jsx';
import { ChevronRightIcon } from './Icons.jsx';
import { newsItems } from '../data/news.js';

export default function NewsSection() {
  return (
    <section className="section news-section" id="news" aria-labelledby="news-title">
      <div className="container">
        <SectionHeading
          level={1}
          index={0}
          eyebrow="Latest Updates"
          titleId="news-title"
          title="News &"
          highlight="Announcements"
          text="Stay updated with the latest news, achievements, and developments from Bano Qabil."
        />

        <div className="card-grid">
          {newsItems.map((item, i) => (
            <NewsCard key={item.id} item={item} index={i + 1} />
          ))}
        </div>

        <Reveal className="center-action" index={newsItems.length + 1}>
          <a className="btn btn-primary btn-lg" href="#news">
            View More News
            <ChevronRightIcon />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
