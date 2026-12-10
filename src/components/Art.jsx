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
