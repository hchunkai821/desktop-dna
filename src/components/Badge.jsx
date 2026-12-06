/** Geometric persona badges, drawn in each persona's accent color. */
export default function Badge({ type, accent, soft, mid, size = 64 }) {
  const common = { width: size, height: size, viewBox: '0 0 64 64', fill: 'none', 'aria-hidden': true };

  if (type === 'mx') {
    // Horizontal scroll: a mouse wheel flanked by left and right chevrons
    return (
      <svg {...common}>
        <circle cx="32" cy="32" r="30" fill={soft} />
        <circle cx="32" cy="32" r="30" stroke={accent} strokeOpacity="0.15" />
        <rect x="24" y="15" width="16" height="34" rx="8" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
        <rect x="30.5" y="21" width="3" height="9" rx="1.5" fill={accent} />
        <path d="M14 32h6M44 32h6" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        <path d="M17 28.5 13.5 32l3.5 3.5M47 28.5l3.5 3.5-3.5 3.5" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M27 38h10M27 42h10" stroke={mid} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === 'pebble') {
    // A smooth pebble with sound waves fading to silence
    return (
      <svg {...common}>
        <circle cx="32" cy="32" r="30" fill={soft} />
        <circle cx="32" cy="32" r="30" stroke={accent} strokeOpacity="0.15" />
        <path d="M14 35c0-8 7-14 16-14 7 0 12 4 12 11 0 7-7 12-15 12-8 0-13-3-13-9Z" fill={accent} />
        <path d="M20 32c2-4 6-6 10-6" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M46 27c2 1.6 3 3.2 3 5s-1 3.4-3 5" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        <path d="M51 23c3 2.6 4.5 5.6 4.5 9s-1.5 6.4-4.5 9" stroke={mid} strokeWidth="1.6" strokeLinecap="round" strokeDasharray="2 3" />
      </svg>
    );
  }

  if (type === 'ergo') {
    // A protractor showing the 57° vertical angle
    const rad = (57 * Math.PI) / 180;
    const ex = 14 + 36 * Math.cos(rad);
    const ey = 48 - 36 * Math.sin(rad);
    const ax = 14 + 14 * Math.cos(rad);
    const ay = 48 - 14 * Math.sin(rad);
    return (
      <svg {...common}>
        <circle cx="32" cy="32" r="30" fill={soft} />
        <circle cx="32" cy="32" r="30" stroke={accent} strokeOpacity="0.15" />
        <path d="M14 48h36" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        <path d="M50 48a36 36 0 0 0-36-36" stroke={mid} strokeWidth="1.5" strokeDasharray="2 3" />
        <path d={`M14 48L${ex.toFixed(2)} ${ey.toFixed(2)}`} stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
        <path d={`M28 48A14 14 0 0 0 ${ax.toFixed(2)} ${ay.toFixed(2)}`} stroke={accent} strokeWidth="1.6" />
        <circle cx="14" cy="48" r="2.6" fill={accent} />
        <circle cx={ex} cy={ey} r="3.2" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
        <text x="33" y="43" fontSize="8" fontWeight="700" fill={accent} fontFamily="Plus Jakarta Sans, sans-serif">57°</text>
      </svg>
    );
  }

  // pop: Bauhaus-style overlapping shapes
  return (
    <svg {...common}>
      <circle cx="32" cy="32" r="30" fill={soft} />
      <circle cx="32" cy="32" r="30" stroke={accent} strokeOpacity="0.15" />
      <circle cx="26" cy="27" r="11" fill={accent} />
      <circle cx="38" cy="33" r="11" fill={mid} fillOpacity="0.85" />
      <rect x="21" y="37" width="14" height="14" rx="3" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
      <circle cx="44" cy="18" r="3" fill={accent} />
      <path d="M44 44h7M47.5 40.5v7" stroke={accent} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Small line drawing of the recommended gear, used when no product photo is provided. */
export function GearIllustration({ type, accent, mid, size = 56 }) {
  const common = { width: size, height: size, viewBox: '0 0 56 56', fill: 'none', 'aria-hidden': true };
  const keys = (x0, y0, cols, rows, w, h, gap) => {
    const out = [];
    for (let r = 0; r < rows; r += 1)
      for (let c = 0; c < cols; c += 1)
        out.push(<rect key={`${r}-${c}`} x={x0 + c * (w + gap)} y={y0 + r * (h + gap)} width={w} height={h} rx="0.8" fill={mid} />);
    return out;
  };

  if (type === 'ergo') {
    return (
      <svg {...common}>
        <path d="M6 40c8-4 20-5 30-3v8H6v-5Z" stroke={accent} strokeWidth="1.6" strokeLinejoin="round" />
        {keys(9, 39.5, 6, 1, 3, 2, 1.3)}
        <path d="M38 44c0-10 3-22 9-26 4 2 5 10 5 18 0 5-2 8-7 8h-7Z" fill="#FFFFFF" stroke={accent} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M44 22c-1.5 4-2.2 8-2.5 12" stroke={accent} strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'pop') {
    return (
      <svg {...common}>
        <rect x="4" y="30" width="34" height="16" rx="5" stroke={accent} strokeWidth="1.8" />
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} cx={10 + i * 5.5} cy="36" r="1.8" fill={i % 2 ? mid : accent} />
        ))}
        <rect x="10" y="40.5" width="22" height="2.6" rx="1.3" fill={mid} />
        <rect x="41" y="18" width="12" height="20" rx="6" fill={accent} />
        <path d="M47 21v5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'pebble') {
    return (
      <svg {...common}>
        <rect x="4" y="32" width="32" height="12" rx="3" stroke={accent} strokeWidth="1.8" />
        {keys(7.5, 35, 8, 2, 2.4, 2, 1.2)}
        <ellipse cx="46" cy="36" rx="7" ry="9" fill="#FFFFFF" stroke={accent} strokeWidth="1.8" />
        <path d="M43 31.5c1-1.5 2.8-2.3 4.5-2" stroke={accent} strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="3" y="31" width="30" height="14" rx="2.5" stroke={accent} strokeWidth="1.8" />
      {keys(6, 34, 7, 2, 2.4, 2.4, 1.3)}
      <rect x="9" y="41" width="18" height="1.8" rx="0.9" fill={mid} />
      <path d="M40 46c-2-3-3-9-2-15 1-6 5-9 9-9 5 0 8 4 8 10 0 7-3 12-6 14h-9Z" fill="#FFFFFF" stroke={accent} strokeWidth="1.8" strokeLinejoin="round" />
      <rect x="45" y="25" width="3" height="7" rx="1.5" fill={accent} />
      <path d="M39 36h4" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
