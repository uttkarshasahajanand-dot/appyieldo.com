// Brand logo: the designer-provided SVG artwork (/image/appyieldo-logo.svg and /image/appyieldo-mark.svg).
// Both files are tightly cropped copies of public/image/2.AppYieldo.svg; the artwork and colours are untouched.
const LOGO_RATIO = 5273 / 1152
const MARK_RATIO = 1047 / 1047

/** The symbol only (square). size = height in px. */
export function LogoMark({ size = 40, className = '' }) {
  return (
    <img
      src="/image/appyieldo-mark.svg"
      alt=""
      aria-hidden="true"
      width={Math.round(size * MARK_RATIO)}
      height={size}
      className={`block max-w-none ${className}`}
      decoding="async"
    />
  )
}

/**
 * variant 'color': for light backgrounds, the logo is shown as designed.
 * variant 'light': for dark / plum backgrounds. The logo has black and purple lettering, so it sits on a
 * small white plate instead of being recoloured.
 * size = reference height in px (the logo is drawn size * 1.05 tall; width follows the aspect ratio).
 */
export default function Logo({ variant = 'color', size = 40, className = '' }) {
  const height = Math.round(size * 1.05)
  const img = (
    <img
      src="/image/appyieldo-logo.svg"
      alt="AppYieldo"
      width={Math.round(height * LOGO_RATIO)}
      height={height}
      className="block w-auto max-w-none transition-all"
      style={{ height }}
      decoding="async"
    />
  )
  if (variant === 'light') {
    return <span className={`inline-flex items-center rounded-2xl bg-white px-3 py-2 ${className}`}>{img}</span>
  }
  return <span className={`inline-flex items-center ${className}`}>{img}</span>
}
