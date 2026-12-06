/**
 * ColonyMark - Logo mark de Colony
 * Antigua hormiga en un túnel circular
 */
export function ColonyMark() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 100 100"
      aria-label="Colony logo"
      role="img"
    >
      {/* Tunnel background with perspective */}
      <ellipse cx="50" cy="50" rx="32" ry="20" fill="none" stroke="var(--border)" strokeWidth="2" />
      <ellipse cx="50" cy="50" rx="26" ry="17" fill="none" stroke="var(--surface-hover)" strokeWidth="1" opacity="0.6" />
      <ellipse cx="50" cy="50" rx="20" ry="13" fill="none" stroke="var(--bg-deep)" strokeWidth="1" opacity="0.4" />

      {/* Antenna */}
      <circle cx="62" cy="38" r="2" fill="var(--text)" />
      <line x1="65" y1="36" x2="72" y2="28" stroke="var(--text)" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />

      {/* Body - simplified ant shape */}
      <path
        d="M45 48 Q50 36 55 48 T70 48 L70 52 L55 52 Q50 64 45 52 Z"
        fill="none"
        stroke="var(--text)"
        strokeWidth="1.5"
      />
      
      {/* Thorax */}
      <ellipse cx="63" cy="50" rx="7" ry="5" fill="none" stroke="var(--amber)" strokeWidth="1.5" opacity="0.9" />

      {/* Legs - three on one side suggested */}
      <path d="M48 52 L44 60 M52 52 L58 60 M56 52 L62 60" fill="none" stroke="var(--text-faint)" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}
