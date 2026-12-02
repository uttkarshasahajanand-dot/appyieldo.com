import { Link } from 'react-router-dom'
import { Check, Star as StarIcon, ArrowUpRight } from 'lucide-react'
import AnimatedSection from './AnimatedSection'
import { Star, SectionTitle } from './Ui'

/* Content blocks for the transferred copy, built from this site's own tokens and shapes. */

const tones = { ivory: 'bg-ivory', mist: 'bg-mist' }

/** Standard page section. tone: 'ivory' | 'mist'. */
export function Section({ tone = 'ivory', children, id, className = '', 'aria-labelledby': labelledBy }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${tones[tone]} py-16 md:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-5 md:px-8">{children}</div>
    </section>
  )
}

/** Plain bordered card used by most blocks. */
export function Card({ children, className = '', hover = true }) {
  return (
    <div className={`h-full rounded-[1.75rem] border-2 border-line bg-white p-6 shadow-soft ${hover ? 'transition-colors duration-300 hover:border-plum/60' : ''} ${className}`}>
      {children}
    </div>
  )
}

export function BulletList({ items, className = '' }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((b, i) => (
        <li key={`${i}-${b}`} className="flex items-start gap-3 text-[0.97rem] text-body">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose text-aubergine">
            <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
          </span>
          <span>{b}</span>
        </li>
      ))}
    </ul>
  )
}

export function MiniLabel({ children, className = '' }) {
  return <p className={`font-display text-xs font-bold uppercase tracking-[0.16em] text-deep ${className}`}>{children}</p>
}

export function TrustChips({ items, icons, className = '' }) {
  return (
    <ul className={`flex flex-wrap gap-x-7 gap-y-3 ${className}`} aria-label="Trust indicators">
      {items.map((t, i) => {
        const Icon = icons?.[i]
        return (
          <li key={t} className="flex items-center gap-2 font-semibold text-deep">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rose text-aubergine">
              {Icon ? <Icon className="h-4 w-4" aria-hidden="true" /> : <Check className="h-4 w-4" aria-hidden="true" />}
            </span>
            {t}
          </li>
        )
      })}
    </ul>
  )
}

export function AdBanner({ ad }) {
  return (
    <AnimatedSection className="mb-10">
      <div className="overflow-hidden rounded-[1.75rem] border-2 border-line bg-white shadow-soft">
        <Link to={ad.href} aria-label={ad.title}>
          <img src={ad.image} alt={ad.title} loading="lazy" width="1200" height="300" className="h-32 w-full object-cover" />
        </Link>
        <div className="flex items-center justify-between gap-4 p-4">
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-deep">{ad.title}</p>
            <p className="text-sm text-body">{ad.note}</p>
          </div>
          <Link to={ad.href} className="inline-flex items-center gap-1.5 font-display font-bold text-deep underline-offset-4 hover:underline">
            {ad.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </AnimatedSection>
  )
}

/** Plum stat band. items: [{value,label}] */
export function StatBand({ items, label = 'Key figures' }) {
  return (
    <div className="on-dark rounded-[2rem] bg-plum px-6 py-10 text-ivory md:px-10" role="group" aria-label={label}>
      <dl className={`grid gap-8 ${items.length === 3 ? 'sm:grid-cols-3' : 'grid-cols-2 lg:grid-cols-4'}`}>
        {items.map((s) => (
          <div key={s.label} className="border-l-4 border-lemon pl-5">
            <dd className="font-display text-4xl font-extrabold text-ivory md:text-5xl">{s.value}</dd>
            <dt className="mt-1 text-sm font-semibold text-ivory/90">{s.label}</dt>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function Testimonials({ items, eyebrow, title, text, tone = 'ivory' }) {
  return (
    <Section tone={tone}>
      <SectionTitle align="center" eyebrow={eyebrow} text={text}>{title}</SectionTitle>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {items.map((t, i) => (
          <AnimatedSection key={t.name} delay={i * 0.08} className="h-full">
            <figure className="flex h-full flex-col rounded-[1.75rem] border-2 border-plum bg-white p-7 shadow-soft">
              <div className="flex gap-1 text-plum" aria-label={`${t.rating} out of 5`}>
                {Array.from({ length: t.rating || 5 }).map((_, k) => <StarIcon key={k} className="h-5 w-5 fill-current" aria-hidden="true" />)}
              </div>
              <blockquote className="mt-4 flex-1 italic text-body">"{t.content}"</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t-2 border-line pt-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-rose font-display font-extrabold text-aubergine" aria-hidden="true">{t.name.charAt(0)}</span>
                <span>
                  <span className="block font-display font-bold text-deep">{t.name}</span>
                  <span className="block text-sm text-body">{t.role}, {t.company}</span>
                </span>
              </figcaption>
            </figure>
          </AnimatedSection>
        ))}
      </div>
    </Section>
  )
}

/** Detail-page block: optional heading and lead, then a grid of cards (title, desc, bullets, image). */
export function CardBlock({ block, tone = 'ivory' }) {
  const cols = block.cards.length === 2 ? 'md:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'
  return (
    <Section tone={tone}>
      {block.heading ? (
        <SectionTitle eyebrow={block.label} text={block.lead}>{block.heading}</SectionTitle>
      ) : block.label ? null : null}
      <div className={`${block.heading ? 'mt-12' : ''} grid gap-6 ${cols}`}>
        {block.cards.map((c, i) => (
          <AnimatedSection key={c.title} delay={(i % 3) * 0.07} className="h-full">
            <div className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border-2 border-line bg-white shadow-soft transition-colors duration-300 hover:border-plum/60">
              {c.img && <img src={c.img} alt={c.title} loading="lazy" width="800" height="560" className="aspect-[10/7] w-full object-cover" />}
              <div className="p-6">
                <h3 className="font-display text-xl font-extrabold text-deep">{c.title}</h3>
                {c.desc && <p className="mt-2 text-body">{c.desc}</p>}
                {c.bullets && <BulletList items={c.bullets} className="mt-4" />}
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </Section>
  )
}

/** Closing CTA-style panel for pages that need heading + text + buttons (uses Star decoration). */
export function Deco() {
  return <Star className="absolute -right-3 -top-3 h-16 w-16 animate-spin-slow text-lemon" />
}
