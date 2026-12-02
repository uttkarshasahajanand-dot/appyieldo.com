import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import AnimatedSection from './AnimatedSection'

/** Resize an Unsplash url that uses ?w=..&h=.. */
export const sized = (url, w, h) => url.replace(/w=\d+&h=\d+/, `w=${w}&h=${h}`)

/* ---------- decorative shapes (all decorative, aria-hidden) ---------- */
export function Star({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false" {...rest}>
      <path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" />
    </svg>
  )
}

export function Squiggle({ className = '', strokeWidth = 3.5 }) {
  return (
    <svg viewBox="0 0 120 16" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M2 8Q12 0 22 8T42 8T62 8T82 8T102 8T118 8" />
    </svg>
  )
}

export function Burst({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M50 0l8 20 18-12-2 22 22-2-12 18 20 8-20 8 12 18-22-2 2 22-18-12-8 20-8-20-18 12 2-22-22 2 12-18L0 50l20-8L8 24l22 2-2-22 18 12z" />
    </svg>
  )
}

/** Highlight: hand-drawn underline blob (rose or lemon) behind a word. */
export function Mark({ children, color = 'rose', className = '' }) {
  const fill = color === 'lemon' ? '#E6DEFF' : '#B9A7FF'
  return (
    <span className={`relative inline-block ${className}`}>
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 200 22"
        preserveAspectRatio="none"
        className="absolute -left-[2%] -bottom-[0.06em] h-[0.46em] w-[104%] reveal-x"
      >
        <path fill={fill} d="M2 11C28 3 60 15 100 8S168 3 198 9l-1 8c-34-4-70 3-108 1S24 18 3 17z" />
      </svg>
      <span className="relative">{children}</span>
    </span>
  )
}

/* ---------- text blocks ---------- */
export function Eyebrow({ children, tone = 'light', icon: Icon, className = '' }) {
  const dark = tone === 'dark'
  return (
    <p
      className={`inline-flex items-center gap-2.5 font-display text-[0.8rem] font-bold uppercase tracking-[0.16em] ${dark ? 'text-lemon' : 'text-deep'} ${className}`}
    >
      {Icon ? <Icon className="h-4 w-4" aria-hidden="true" /> : <span className={`h-2.5 w-2.5 rounded-full ${dark ? 'bg-lemon' : 'bg-rose'}`} aria-hidden="true" />}
      {children}
    </p>
  )
}

export function SectionTitle({ eyebrow, children, text, tone = 'light', align = 'left', className = '', as: Tag = 'h2' }) {
  const dark = tone === 'dark'
  const center = align === 'center'
  return (
    <AnimatedSection className={`${center ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && <Eyebrow tone={tone} className="mb-5">{eyebrow}</Eyebrow>}
      <Tag className={`font-display text-[clamp(2rem,4.3vw,3.4rem)] font-extrabold leading-[1.04] ${dark ? 'text-ivory' : 'text-deep'} ${center ? 'mx-auto max-w-3xl' : 'max-w-3xl'}`}>
        {children}
      </Tag>
      {text && <p className={`mt-5 max-w-[60ch] text-lg ${dark ? 'text-ivory/90' : 'text-body'} ${center ? 'mx-auto' : ''}`}>{text}</p>}
    </AnimatedSection>
  )
}

/* ---------- buttons ---------- */
const variants = { plum: 'btn-plum', outline: 'btn-outline', rose: 'btn-rose', lemon: 'btn-lemon', ghost: 'btn-ghost-light' }

export function ButtonLink({ to, href, variant = 'plum', arrow = true, external = false, children, className = '', ...rest }) {
  const cls = `btn group ${variants[variant]} ${className}`
  const Icon = external ? ArrowUpRight : ArrowRight
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <Icon className="h-[1.05em] w-[1.05em] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />}
    </>
  )
  if (href) return <a href={href} className={cls} {...rest}>{inner}</a>
  return <Link to={to} className={cls} {...rest}>{inner}</Link>
}

/* ---------- lists ---------- */
export function CheckList({ items, className = '', tone = 'light' }) {
  const dark = tone === 'dark'
  return (
    <ul className={`space-y-3.5 ${className}`}>
      {items.map((t) => (
        <li key={t} className={`flex items-start gap-3 ${dark ? 'text-ivory/90' : 'text-body'}`}>
          <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${dark ? 'bg-lemon text-aubergine' : 'bg-rose text-aubergine'}`}>
            <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
          </span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  )
}

/* ---------- framed images ---------- */
const shapes = {
  arch: 'rounded-t-[999px] rounded-b-[2rem]',
  pill: 'rounded-[999px]',
  round: 'rounded-[2rem]',
  leaf: 'rounded-tl-[5.5rem] rounded-br-[5.5rem] rounded-tr-[1.5rem] rounded-bl-[1.5rem]',
  blob: 'rounded-[3rem_1rem_3rem_1rem]',
  square: 'rounded-none',
}

export function Frame({ src, alt = '', shape = 'arch', className = '', imgClassName = '' }) {
  return (
    <div className={`overflow-hidden bg-plum/10 ${shapes[shape]} ${className}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" className={`h-full w-full object-cover ${imgClassName}`} />
    </div>
  )
}

/** Small numbered label like "01 / About". */
export function NumLabel({ n, children, tone = 'light' }) {
  const dark = tone === 'dark'
  return (
    <span className={`inline-flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.16em] ${dark ? 'text-lemon' : 'text-deep'}`}>
      <span className={`flex h-9 w-9 items-center justify-center rounded-full border-2 ${dark ? 'border-lemon' : 'border-plum'}`}>{n}</span>
      {children}
    </span>
  )
}
