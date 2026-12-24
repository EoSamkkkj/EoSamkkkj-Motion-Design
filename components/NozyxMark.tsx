/** O N da Nozyx em uma cor só (currentColor). */
export default function NozyxMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="currentColor" aria-hidden="true">
      <path d="M0 12 L26 50 L26 100 L0 100 Z" />
      <path d="M74 0 L100 0 L100 88 L74 50 Z" />
      <path d="M0 0 L30 0 L100 100 L70 100 Z" />
    </svg>
  );
}
