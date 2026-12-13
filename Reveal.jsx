import { useEffect, useRef, useState } from 'react';

/**
 * Fades/slides its child into view the first time it scrolls on screen.
 * `index` staggers the animation (0 / 80 / 160 ms, repeating).
 * `as` lets you pick the HTML tag (div, header, article, ...).
 */
export default function Reveal({ as: Tag = 'div', className = '', index = 0, children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => !('IntersectionObserver' in window));

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <Tag
      ref={ref}
      className={`${className} reveal${visible ? ' is-visible' : ''}`.trim()}
      style={{ animationDelay: `${(index % 3) * 80}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
