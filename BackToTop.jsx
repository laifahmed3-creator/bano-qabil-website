import { ChevronUpIcon } from './Icons.jsx';

export default function BackToTop({ visible }) {
  const handleClick = (e) => {
    // The button hides itself once the page is near the top. Releasing focus first keeps the
    // browser's smooth scroll from being cancelled when the focused button disappears.
    e.currentTarget.blur();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      className="back-to-top"
      id="back-to-top"
      type="button"
      aria-label="Back to top"
      hidden={!visible}
      onClick={handleClick}
    >
      <ChevronUpIcon />
    </button>
  );
}
