type P = { size?: number; label?: string };

function svgProps(size: number, label?: string) {
  return label
    ? { width: size, height: size, role: 'img' as const, 'aria-label': label }
    : { width: size, height: size, 'aria-hidden': true as const };
}

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

export function EyeIcon({ size = 18, label }: P) {
  return (
    <svg viewBox="0 0 24 24" {...svgProps(size, label)} {...stroke}>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function CheckIcon({ size = 18, label }: P) {
  return (
    <svg viewBox="0 0 24 24" {...svgProps(size, label)} {...stroke}>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

export function BoxIcon({ size = 26 }: P) {
  return (
    <svg viewBox="0 0 24 24" {...svgProps(size)} {...stroke}>
      <path d="M4 7l2-3h12l2 3" />
      <rect x="4" y="7" width="16" height="13" rx="2" />
      <path d="M9 12h6" />
    </svg>
  );
}
