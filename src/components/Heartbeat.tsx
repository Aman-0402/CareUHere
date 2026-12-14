/** The site's signature line. Draws when it scrolls into view. */
export default function Heartbeat({ className = "text-accent" }: { className?: string }) {
  return (
    <svg data-reveal viewBox="0 0 1200 80" preserveAspectRatio="none" className={`beat block h-14 w-full ${className}`} aria-hidden>
      <path pathLength="1" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke"
        d="M0 44H300l18-10 16 10h28l12 10 18-48 20 66 14-28h40l22-16 24 16h240l18-10 16 10h24l12 10 18-48 20 66 14-28h40l22-16 24 16H1200" />
    </svg>
  );
}
