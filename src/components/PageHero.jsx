import AnimatedSection from './AnimatedSection'
import { Eyebrow, Star, Squiggle } from './Ui'

function Deco({ variant }) {
  if (variant === 'b') {
    return (
      <>
        <div className="pointer-events-none absolute -right-10 bottom-0 h-56 w-44 rounded-t-full bg-lemon md:h-80 md:w-60" aria-hidden="true" />
        <Squiggle className="pointer-events-none absolute right-[28%] top-32 hidden w-28 text-rose md:block" strokeWidth={4} />
        <Star className="pointer-events-none absolute right-[8%] top-36 h-10 w-10 animate-spin-slow text-deep" />
      </>
    )
  }
  if (variant === 'c') {
    return (
      <>
        <div className="pointer-events-none absolute -left-16 bottom-[-4rem] h-48 w-48 rounded-full bg-rose md:h-64 md:w-64" aria-hidden="true" />
        <div className="pointer-events-none absolute right-8 top-32 h-20 w-20 rounded-full border-[10px] border-plum md:right-[10%] md:h-28 md:w-28" aria-hidden="true" />
        <Star className="pointer-events-none absolute right-[22%] bottom-10 h-12 w-12 animate-wiggle text-lemon" />
      </>
    )
  }
  return (
    <>
      <div className="pointer-events-none absolute -right-16 -top-10 h-56 w-56 rounded-full bg-rose md:h-[26rem] md:w-[26rem]" aria-hidden="true" />
      <Star className="pointer-events-none absolute right-[14%] top-40 h-14 w-14 animate-spin-slow text-lemon md:h-20 md:w-20" />
      <Squiggle className="pointer-events-none absolute bottom-8 right-[6%] hidden w-32 text-deep md:block" strokeWidth={4} />
    </>
  )
}

/** Inner-page hero: Buttercream, editorial headline, optional aside and decorative shapes. */
export default function PageHero({ eyebrow, icon, title, children, actions, aside, deco = 'a', tone = 'cream' }) {
  return (
    <section className={`relative overflow-hidden ${tone === 'ivory' ? 'bg-ivory' : 'bg-mist'} pb-14 pt-36 md:pb-20 md:pt-44`}>
      <Deco variant={deco} />
      <div className={`relative z-10 mx-auto max-w-7xl px-5 md:px-8 ${aside ? 'grid items-center gap-12 lg:grid-cols-12' : ''}`}>
        <AnimatedSection className={aside ? 'lg:col-span-7' : 'max-w-4xl'}>
          {eyebrow && <Eyebrow icon={icon} className="mb-6">{eyebrow}</Eyebrow>}
          <h1 className="font-display text-[clamp(2.6rem,6.2vw,5rem)] font-extrabold leading-[1] text-deep">{title}</h1>
          {children && <div className="mt-6 max-w-[58ch] text-lg text-body md:text-xl">{children}</div>}
          {actions && <div className="mt-8 flex flex-wrap gap-4">{actions}</div>}
        </AnimatedSection>
        {aside && <AnimatedSection delay={0.15} direction="left" className="lg:col-span-5">{aside}</AnimatedSection>}
      </div>
    </section>
  )
}
