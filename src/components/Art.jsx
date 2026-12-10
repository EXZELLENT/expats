import { useId } from 'react';

/** Folder-tab logo mark with a route dot. */
export function LogoMark({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M4 12a4 4 0 0 1 4-4h9l3 4h12a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="var(--brand)" />
      <path d="M4 18h32v12a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" style={{ fill: 'color-mix(in srgb, var(--brand) 72%, #000)' }} />
      <path d="M11 27c4-6 9 2 14-4" stroke="var(--honey)" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <circle cx="27.5" cy="21.5" r="3" fill="var(--honey)" />
    </svg>
  );
}

/** Geometric illustrated portrait: one light direction, a shadow plane on the face. */
export function Portrait({ skin, hair, hairStyle = 'short', shirt, bg, size = 96, label }) {
  const id = useId().replace(/:/g, '');
  const shade = `color-mix(in srgb, ${skin} 78%, #000)`;
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" role="img" aria-label={label}>
      <defs>
        <clipPath id={`c${id}`}><circle cx="60" cy="60" r="60" /></clipPath>
        <clipPath id={`h${id}`}><ellipse cx="60" cy="56" rx="20" ry="23" /></clipPath>
      </defs>
      <g clipPath={`url(#c${id})`}>
        <rect width="120" height="120" style={{ fill: bg }} />
        <circle cx="60" cy="118" r="62" fill="#fff" opacity=".28" />
        {hairStyle === 'bun' && <circle cx="60" cy="26" r="10" fill={hair} />}
        <path d="M20 124c0-24 18-38 40-38s40 14 40 38z" fill={shirt} />
        <path d="M60 86c22 0 40 14 40 38H62z" fill="#000" opacity=".14" />
        <rect x="52" y="70" width="16" height="18" rx="6" fill={shade} />
        <circle cx="40" cy="58" r="4.5" fill={skin} />
        <circle cx="80" cy="58" r="4.5" fill={shade} />
        <ellipse cx="60" cy="56" rx="20" ry="23" fill={skin} />
        <g clipPath={`url(#h${id})`}><path d="M64 30c14 4 20 18 16 34s-10 20-16 22z" fill={shade} opacity=".55" /></g>
        {hairStyle === 'short' && <path d="M39 54c-2-18 8-28 22-28s23 9 20 28c-3-9-8-13-14-14-7 4-17 5-28 14z" fill={hair} />}
        {hairStyle === 'bun' && <path d="M39 56c-1-19 9-29 21-29s22 10 21 29c-4-11-11-17-21-17s-17 6-21 17z" fill={hair} />}
        {hairStyle === 'fade' && <path d="M41 46c2-12 10-18 19-18s17 6 19 18c-5-5-11-7-19-7s-14 2-19 7z" fill={hair} />}
        <path d="M50 58q3-3 6 0M64 58q3-3 6 0" stroke="#1b1512" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M53 67q7 6 14 0" stroke="#1b1512" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <circle cx="48" cy="64" r="3" fill="#e0776a" opacity=".25" />
        <circle cx="72" cy="64" r="3" fill="#e0776a" opacity=".2" />
      </g>
    </svg>
  );
}

/* City landmarks, drawn on a 100 x 80 box with the ground at y = 78.
   a = body, s = shadow plane, l = distant/low buildings, h = honey, c = clay, g = sage copper. */
const LANDMARKS = {
  berlin: (
    <>
      <rect className="lm-l" x="22" y="62" width="18" height="16" rx="1" />
      <rect className="lm-l" x="62" y="56" width="20" height="22" rx="1" />
      <polygon className="lm-a" points="46,78 54,78 52.4,38 47.6,38" />
      <polygon className="lm-s" points="50,78 54,78 52.4,38 50,38" />
      <rect className="lm-a" x="49.2" y="5" width="1.6" height="18" />
      <rect className="lm-c" x="49.5" y="1" width="1" height="6" />
      <circle className="lm-a" cx="50" cy="30" r="9" />
      <path className="lm-s" d="M50 21a9 9 0 0 1 0 18z" />
      <rect className="lm-h" x="45" y="38" width="10" height="2.4" rx="1.2" />
    </>
  ),
  munich: (
    <>
      <polygon className="lm-s" points="30,52 70,52 65,44 35,44" />
      <rect className="lm-l" x="30" y="52" width="40" height="26" />
      <rect className="lm-a" x="28" y="28" width="13" height="50" />
      <rect className="lm-s" x="34.5" y="28" width="6.5" height="50" />
      <rect className="lm-a" x="59" y="28" width="13" height="50" />
      <rect className="lm-s" x="65.5" y="28" width="6.5" height="50" />
      <path className="lm-g" d="M27.5 29c0-14 14-14 14 0z" />
      <path className="lm-g" d="M58.5 29c0-14 14-14 14 0z" />
      <rect className="lm-h" x="33.6" y="13" width="1.8" height="6" />
      <rect className="lm-h" x="64.6" y="13" width="1.8" height="6" />
      <rect className="lm-h" x="45" y="58" width="10" height="12" rx="5" />
    </>
  ),
  hamburg: (
    <>
      <rect className="lm-c" x="10" y="48" width="80" height="30" />
      {Array.from({ length: 24 }, (_, i) => <rect key={i} className="lm-h" x={15 + (i % 8) * 9.5} y={53 + Math.floor(i / 8) * 8} width="3.6" height="4" rx=".6" />)}
      <path className="lm-l" d="M10 48V31q10-8 20 0 10-13 22-2 12-14 23-2 9-7 15 2v19z" />
      <path className="lm-a" d="M10 31q10-8 20 0 10-13 22-2 12-14 23-2 9-7 15 2v3q-6-8-15-2-11-11-23 2-12-10-22 2-10-7-20 0z" />
      {[22, 34, 46, 58, 70, 82].map((x) => <rect key={x} className="lm-a" x={x} y="34" width="1.2" height="14" opacity=".55" />)}
    </>
  ),
  frankfurt: (
    <>
      <rect className="lm-l" x="12" y="40" width="14" height="38" />
      <rect className="lm-a" x="30" y="22" width="15" height="56" />
      <rect className="lm-s" x="38" y="22" width="7" height="56" />
      <polygon className="lm-c" points="30,22 45,22 37.5,8" />
      <rect className="lm-a" x="50" y="14" width="13" height="64" />
      <rect className="lm-s" x="57" y="14" width="6" height="64" />
      <rect className="lm-a" x="56" y="4" width="1.4" height="10" />
      <rect className="lm-l" x="68" y="36" width="18" height="42" />
      {[26, 34, 42, 50, 58, 66].map((y) => <rect key={y} className="lm-h" x="52" y={y} width="4" height="2" />)}
    </>
  ),
  leipzig: (
    <>
      <rect className="lm-l" x="14" y="54" width="20" height="24" />
      <polygon className="lm-s" points="14,54 34,54 24,46" />
      <path className="lm-a" d="M40 78V24q10-14 20 0v54z" />
      <path className="lm-s" d="M50 14q6 2 10 10v54H50z" />
      {[30, 38, 46, 54, 62, 70].map((y) => <rect key={y} className="lm-h" x="43" y={y} width="5" height="2" />)}
      <rect className="lm-l" x="66" y="48" width="20" height="30" />
      <rect className="lm-h" x="70" y="54" width="12" height="3" />
    </>
  ),
  cottbus: (
    <>
      <rect className="lm-a" x="20" y="32" width="14" height="46" />
      <rect className="lm-s" x="27" y="32" width="7" height="46" />
      <polygon className="lm-c" points="18,32 36,32 27,10" />
      <rect className="lm-h" x="24.5" y="40" width="5" height="7" rx="2.5" />
      <rect className="lm-l" x="46" y="54" width="42" height="24" />
      <path className="lm-h" d="M55 54q12-26 24 0z" />
      <rect className="lm-a" x="66" y="24" width="2" height="8" />
      {[50, 58, 74, 82].map((x) => <rect key={x} className="lm-a" x={x} y="60" width="3" height="18" />)}
    </>
  ),
};

export function Landmark({ city, className = '' }) {
  return (
    <svg viewBox="0 0 100 80" className={className} aria-hidden="true" preserveAspectRatio="xMidYMax meet">
      {LANDMARKS[city]}
    </svg>
  );
}
