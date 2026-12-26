export function DirectionArrow({ direction = 'up-right' }) {
  return (
    <svg
      aria-hidden="true"
      className={`direction-arrow arrow-${direction}`}
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}
export function WhatsApp() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.4 11.7a8.4 8.4 0 0 1-12.5 7.4L3 20.5l1.4-4.8a8.4 8.4 0 1 1 16-4Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M8.1 7.4c-.6.1-1 1-.8 1.9.5 2.6 2.8 4.9 5.4 5.7 1.4.4 2.6-.4 2.7-1.1l-2-1.2-.9.8c-1.5-.6-2.6-1.7-3.2-3.1l.7-.8-1-2.1-.9-.1Z"
        fill="currentColor"
      />
    </svg>
  );
}
