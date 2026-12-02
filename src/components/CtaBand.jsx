import AnimatedSection from './AnimatedSection'
import { ButtonLink, Star, Squiggle } from './Ui'

/** Closing colour-block call to action (Soft Rose) that leads into the footer. */
export default function CtaBand({
  eyebrow = 'Start here',
  heading = 'Let us look at your app together.',
  text = 'Ask for a free growth audit or a tailored quote. We reply by email to arrange a short call, with no obligation.',
  primary = { to: '/quote', label: 'Get a quote' },
  secondary = { to: '/offer', label: 'Free growth audit' },
  tone = 'ivory',
}) {
  return (
    <section className={`${tone === 'cream' ? 'bg-mist' : 'bg-ivory'} px-5 pb-6 pt-16 md:px-8 md:pt-24`}>
      <AnimatedSection>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-rose px-7 py-14 md:rounded-[3.5rem] md:px-16 md:py-20">
          <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-lemon md:h-80 md:w-80" aria-hidden="true" />
          <Star className="pointer-events-none absolute right-[18%] bottom-8 h-12 w-12 animate-spin-slow text-deep md:h-16 md:w-16" />
          <Squiggle className="pointer-events-none absolute bottom-10 left-[46%] hidden w-32 text-deep md:block" strokeWidth={4} />
          <div className="relative max-w-3xl">
            {eyebrow && <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-deep">{eyebrow}</p>}
            <h2 className="mt-4 font-display text-[clamp(2.1rem,5vw,4.2rem)] font-extrabold leading-[1.02] text-deep">{heading}</h2>
            <p className="mt-5 max-w-[52ch] text-lg text-aubergine">{text}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink to={primary.to} variant="plum">{primary.label}</ButtonLink>
              {secondary && <ButtonLink to={secondary.to} variant="outline">{secondary.label}</ButtonLink>}
            </div>
          </div>
        </div>
      </AnimatedSection>
    </section>
  )
}
