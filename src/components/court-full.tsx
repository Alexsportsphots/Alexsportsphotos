// Ganzes Handballfeld (40 x 20 m, 10 Einheiten = 1 m) mit Wechselzone, Bänken und Zeitnehmertisch
function Half() {
  return (
    <>
      {/* Tor */}
      <rect x="-10" y="85" width="10" height="30" strokeWidth="3" />
      {/* 6-m-Linie (Torraum) */}
      <path strokeWidth="4" d="M0 25 A60 60 0 0 1 60 85 L60 115 A60 60 0 0 1 0 175" />
      {/* 9-m-Linie (gestrichelt) */}
      <path strokeWidth="3" strokeDasharray="9 7" opacity=".55" d="M43.3 0 A90 90 0 0 1 90 85 L90 115 A90 90 0 0 1 43.3 200" />
      {/* 7-m-Linie und 4-m-Linie */}
      <path strokeWidth="4" d="M70 95 V105" />
      <path strokeWidth="2.5" d="M40 92.5 V107.5" />
    </>
  );
}

export function CourtFull({ className = "" }: { className?: string }) {
  return (
    <svg className={`pointer-events-none absolute fill-none stroke-paper ${className}`} viewBox="-16 -8 432 246" aria-hidden="true" focusable="false">
      {/* Spielfeld und Mittellinie */}
      <rect x="0" y="0" width="400" height="200" strokeWidth="4" />
      <path strokeWidth="4" d="M200 0 V200" />
      {/* Anwurfkreis (4 m Durchmesser) */}
      <circle cx="200" cy="100" r="20" strokeWidth="3" />
      <Half />
      <g transform="translate(400 0) scale(-1 1)"><Half /></g>
      {/* Wechsellinien (4,5 m von der Mittellinie) */}
      <path strokeWidth="3" d="M155 192 V208 M245 192 V208" />
      {/* Auswechselbänke und Zeitnehmertisch */}
      <g strokeWidth="2.5" opacity=".7">
        <rect x="100" y="214" width="48" height="10" rx="2" />
        <rect x="252" y="214" width="48" height="10" rx="2" />
        <rect x="184" y="214" width="32" height="14" rx="2" />
      </g>
    </svg>
  );
}
