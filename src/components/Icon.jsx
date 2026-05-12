const icons = {
  whatsapp: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M17.6 6.32A7.85 7.85 0 0 0 12.05 4 7.94 7.94 0 0 0 5.2 16.05L4 20l4.06-1.18a7.92 7.92 0 0 0 3.99 1.02h.01A7.94 7.94 0 0 0 20 11.93a7.88 7.88 0 0 0-2.4-5.6Zm-5.55 12.2h-.01a6.59 6.59 0 0 1-3.36-.92l-.24-.14-2.4.7.7-2.34-.15-.24a6.6 6.6 0 0 1 10.27-8.16 6.55 6.55 0 0 1 1.93 4.68 6.6 6.6 0 0 1-6.74 6.42Zm3.61-4.93c-.2-.1-1.17-.58-1.35-.65-.18-.07-.32-.1-.45.1-.13.2-.51.65-.62.78-.12.14-.23.15-.43.05a5.4 5.4 0 0 1-1.6-.99 6 6 0 0 1-1.1-1.38c-.12-.2-.01-.3.09-.4.09-.09.2-.23.3-.34.1-.12.13-.2.2-.33.07-.13.04-.25-.02-.35-.05-.1-.45-1.09-.62-1.49-.16-.39-.33-.34-.45-.34h-.39c-.13 0-.35.05-.53.25s-.7.69-.7 1.67c0 .98.72 1.93.82 2.07.1.13 1.42 2.17 3.45 3.05.48.2.86.33 1.15.42.48.16.92.13 1.27.08.39-.06 1.18-.48 1.34-.95.17-.46.17-.86.12-.95-.05-.08-.18-.13-.38-.23Z"
        fill="currentColor"
      />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5.5 4h3.2a1 1 0 0 1 1 .76l.92 3.7a1 1 0 0 1-.26.96L8.97 10.8a13.4 13.4 0 0 0 4.23 4.23l1.38-1.38a1 1 0 0 1 .96-.27l3.7.93a1 1 0 0 1 .76 1V18.5a1.5 1.5 0 0 1-1.5 1.5C9.5 20 4 14.5 4 5.5A1.5 1.5 0 0 1 5.5 4Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  ),
  arrowLeft: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  arrowRight: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  arrowDown: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  menu: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  close: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  kosher: (
    /* Hechsher: rounded rosette with check — reads as an authority mark */
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.6l1.85 1.42 2.32-.27.95 2.13 2.13.95-.27 2.32L20.4 11l-1.42 1.85.27 2.32-2.13.95-.95 2.13-2.32-.27L12 19.4l-1.85-1.42-2.32.27-.95-2.13-2.13-.95.27-2.32L3.6 11l1.42-1.85-.27-2.32 2.13-.95.95-2.13 2.32.27L12 2.6Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M8.4 12.1l2.5 2.5 4.7-5.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  stone: (
    /* Domed brick oven with internal flame — unmistakably a wood-fired oven */
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 19V12a8 8 0 0 1 16 0v7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M3 19h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M9 19v-3.2a3 3 0 0 1 6 0V19"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M12 9.5c.5-.8.5-1.6 0-2.4-.5.6-1.2 1-1.2 1.9 0 .8.7 1.5 1.2 2.2.6-.5 1.4-1 1.4-2 0-.7-.5-1.2-.9-1.7"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  cheese: (
    /* Pizza slice from above — unambiguous food signifier */
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3.5 4.2 17.4a1.4 1.4 0 0 0 1.55 2.04l5.2-1.1a3 3 0 0 1 1.25 0l5.2 1.1a1.4 1.4 0 0 0 1.55-2.04L12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="10.2" cy="11.3" r="1.05" fill="currentColor" />
      <circle cx="13.7" cy="13.4" r="1.05" fill="currentColor" />
      <circle cx="11.5" cy="16" r="1.05" fill="currentColor" />
    </svg>
  ),
  truck: (
    /* Scooter — fits "fast city delivery" better than a generic truck */
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="6" cy="17" r="2.6" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="18" cy="17" r="2.6" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M8.6 17h6.8l1.1-3.2-2.5-3.4h-2.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4 9h3l1.5 4-1 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M14 6h3v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  clock: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  pin: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 21c4-4.5 7-8 7-11a7 7 0 1 0-14 0c0 3 3 6.5 7 11Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3.5l2.7 5.5 6 .9-4.4 4.3 1 6-5.3-2.8L6.7 20l1-6L3.3 9.9l6-.9L12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3l8 3v6c0 4-3.5 7.5-8 9-4.5-1.5-8-5-8-9V6l8-3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  spark: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3v4M12 17v4M3 12h4M17 12h4M5.5 5.5l2.8 2.8M15.7 15.7l2.8 2.8M5.5 18.5l2.8-2.8M15.7 8.3l2.8-2.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  ),
  moon: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12.5l4.5 4.5L19 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  romi: (
    /* a stylized "ר" mark for the logo placeholder */
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="currentColor" />
      <path
        d="M9 10h11c1.5 0 2.5 1 2.5 2.5 0 2-1.5 3-3.5 3l3.5 6.5h-3.5l-3.2-6.2h-3.5V22H9V10Z"
        fill="#fff"
        transform="scale(0.6) translate(11 5)"
      />
    </svg>
  ),
};

export default function Icon({ name, size = 20, className = '', stroke = false }) {
  const node = icons[name];
  if (!node) return null;
  return (
    <span
      className={`icon ${className}`}
      style={{ inlineSize: size, blockSize: size, display: 'inline-flex' }}
      aria-hidden="true"
    >
      {node}
    </span>
  );
}
