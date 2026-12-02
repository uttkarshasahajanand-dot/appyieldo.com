/** AppYieldo mark: an app-window arch holding a rising leaf and a lemon notification dot. */
export function LogoMark({ size = 40, className = '', variant = 'color' }) {
  const light = variant === 'light'
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path d="M4 44V23C4 12 12.5 3.5 24 3.5S44 12 44 23v21z" fill={light ? '#E6DEFF' : '#6554C0'} />
      <path d="M13 37.5C13 25 21 16 35 14c0 14-8 22.5-22 23.5z" fill="#B9A7FF" />
      <path d="M13.5 37C18 31.5 23 26.5 29.5 21" fill="none" stroke="#6554C0" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="16.5" cy="14.5" r="3.4" fill="#E6DEFF" />
    </svg>
  )
}

/** variant: 'color' for light backgrounds, 'light' for dark backgrounds. size = mark height in px. */
export default function Logo({ variant = 'color', size = 40, className = '' }) {
  const light = variant === 'light'
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} role="img" aria-label="AppYieldo">
      <LogoMark size={size} variant={variant} />
      <span
        className={`font-display leading-none tracking-tight ${light ? 'text-cream' : 'text-deep'}`}
        style={{ fontSize: Math.round(size * 0.58), letterSpacing: '-0.03em' }}
        aria-hidden="true"
      >
        <span className="font-extrabold">App</span>
        <span className="font-medium">Yieldo</span>
      </span>
    </span>
  )
}
