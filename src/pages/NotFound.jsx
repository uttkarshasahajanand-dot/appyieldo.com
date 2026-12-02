import { Link } from 'react-router-dom'
import { Home, ArrowUpRight } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import { ButtonLink, Eyebrow, Mark, Star, Squiggle } from '../components/Ui'
import { LogoMark } from '../components/Logo'
import usePageTitle from '../hooks/usePageTitle'

const links = [
  { to: '/service', label: 'Our services' },
  { to: '/about', label: 'About AppYieldo' },
  { to: '/offer', label: 'Free growth audit' },
  { to: '/quote', label: 'Request a quote' },
  { to: '/contact', label: 'Contact us' },
]

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <section className="relative overflow-hidden bg-mist pb-20 pt-36 md:pb-28 md:pt-44">
      <div className="pointer-events-none absolute -left-16 bottom-[-4rem] h-56 w-56 rounded-full bg-rose md:h-80 md:w-80" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-10 top-24 h-40 w-40 rounded-t-full bg-lemon md:h-64 md:w-52" aria-hidden="true" />
      <Squiggle className="pointer-events-none absolute right-[30%] top-32 hidden w-28 text-rose md:block" strokeWidth={4} />

      <div className="relative z-10 mx-auto max-w-5xl px-5 text-center md:px-8">
        <AnimatedSection>
          <Eyebrow className="mb-6">Error 404</Eyebrow>

          {/* 4 [app icon] 4 */}
          <p className="flex items-center justify-center gap-2 font-display font-extrabold leading-none text-deep md:gap-4" aria-hidden="true">
            <span className="text-[clamp(6rem,22vw,15rem)]">4</span>
            <span className="relative flex h-[clamp(5rem,18vw,12rem)] w-[clamp(5rem,18vw,12rem)] items-center justify-center rounded-[28%] border-4 border-plum bg-white">
              <LogoMark size={96} variant="light" className="h-3/5 w-3/5" />
              <Star className="absolute -right-3 -top-3 h-[22%] w-[22%] animate-spin-slow text-lemon" />
            </span>
            <span className="text-[clamp(6rem,22vw,15rem)]">4</span>
          </p>

          <h1 className="mt-6 font-display text-[clamp(2rem,5vw,3.6rem)] font-extrabold leading-[1.04] text-deep">
            This page took a <Mark color="lemon">wrong turn</Mark>
          </h1>
          <p className="mx-auto mt-5 max-w-[52ch] text-lg text-body md:text-xl">
            The page you are looking for does not exist or may have moved. Head back home or try one of these instead.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/" className="btn btn-plum"><Home className="h-5 w-5" aria-hidden="true" /> Back to home</Link>
            <ButtonLink to="/service" variant="outline">View services</ButtonLink>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <ul className="mx-auto mt-14 flex max-w-3xl flex-wrap justify-center gap-3" aria-label="Helpful links">
            {links.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="group inline-flex items-center gap-2 rounded-full border-2 border-plum bg-ivory px-5 py-2.5 font-display font-bold text-deep transition-colors hover:bg-plum hover:text-ivory">
                  {l.label}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </AnimatedSection>
      </div>
    </section>
  )
}
