import Reveal from './Reveal.jsx';

/** Eyebrow pill + big heading (with a green highlighted word) + intro text. */
export default function SectionHeading({ eyebrow, titleId, title, highlight, text, level = 2, index = 0 }) {
  const Heading = `h${level}`;
  return (
    <Reveal as="header" className="section-heading" index={index}>
      <span className="eyebrow">{eyebrow}</span>
      <Heading id={titleId}>
        {title} <span>{highlight}</span>
      </Heading>
      <p>{text}</p>
    </Reveal>
  );
}
