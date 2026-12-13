// Small inline SVG icons (stroke style, inherit the current text colour).
const Svg = ({ children, className = 'icon' }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    {children}
  </svg>
);

export const CalendarIcon = () => (
  <Svg>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </Svg>
);

export const ArrowRightIcon = () => (
  <Svg>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Svg>
);

export const ChevronRightIcon = () => (
  <Svg>
    <path d="m9 6 6 6-6 6" />
  </Svg>
);

export const ExternalIcon = () => (
  <Svg>
    <path d="M7 17 17 7M9 7h8v8" />
  </Svg>
);

export const ChevronUpIcon = () => (
  <Svg>
    <path d="m6 15 6-6 6 6" />
  </Svg>
);

export const GraduationIcon = () => (
  <svg className="cta-icon" viewBox="0 0 64 64" aria-hidden="true">
    <path d="M32 12 4 26l28 14 22-11v16h4V26L32 12Z" fill="currentColor" />
    <path d="M16 38v10c0 4 7 8 16 8s16-4 16-8V38l-16 8-16-8Z" fill="currentColor" opacity=".85" />
  </svg>
);
