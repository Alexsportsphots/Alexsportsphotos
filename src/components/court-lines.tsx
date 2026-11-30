export function CourtLines({ className = "" }: { className?: string }) {
  return (
    <svg className={`pointer-events-none absolute fill-none ${className}`} viewBox="0 0 400 700" aria-hidden="true" focusable="false">
      <path className="stroke-paper opacity-90" strokeWidth="7" d="M400 110 A240 240 0 0 0 400 590" />
      <path className="stroke-paper/25" strokeWidth="6" strokeDasharray="26 20" d="M400 20 A330 330 0 0 0 400 680" />
    </svg>
  );
}
