import { Link } from 'react-router-dom'
import { Mail, MapPin, Clock, ArrowUp, ArrowUpRight, Facebook, Twitter, Linkedin } from 'lucide-react'
import Logo from '../components/Logo'
import { Star, Squiggle } from '../components/Ui'
import { O } from '../content/original'

const f = O.footer

const linkCls = 'inline-flex items-center gap-1 text-ivory/90 underline-offset-4 transition-colors hover:text-lemon hover:underline'
const colTitle = 'mb-4 font-display text-xs font-bold uppercase tracking-[0.18em] text-lemon'

export default function Footer() {
  const year = new Date().getFullYear()
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  return (
    <footer className="on-dark relative text-ivory">
      {/* arched top edge: transparent corners let the page background show through */}
      <div aria-hidden="true" className="h-[clamp(36px,6vw,88px)] bg-plum [clip-path:ellipse(58%_100%_at_50%_100%)]" />
      <div className="relative overflow-hidden bg-plum">
        <Star className="absolute right-[8%] top-6 h-16 w-16 animate-spin-slow text-lemon md:h-24 md:w-24" />
        <Squiggle className="absolute left-[4%] top-10 hidden w-32 text-rose md:block" strokeWidth={4} />
        <div className="absolute -left-20 top-1/3 hidden h-64 w-64 rounded-full bg-aubergine/50 lg:block" aria-hidden="true" />

        <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-10 md:px-8 md:pt-14">
          {/* big CTA */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h2 className="font-display text-[clamp(2.2rem,5.6vw,4.8rem)] font-extrabold leading-[0.98] tracking-tight text-ivory">{O.cta.title}</h2>
              <p className="mt-5 max-w-xl text-lg text-ivory/90">{O.cta.text}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/contact" className="btn btn-lemon">{O.cta.primary} <ArrowUpRight className="h-5 w-5" aria-hidden="true" /></Link>
                <Link to="/service" className="btn btn-ghost-light">{O.cta.secondary}</Link>
              </div>
            </div>
          </div>

          {/* link columns */}
          <div className="mt-14 grid gap-10 border-t border-cream/25 pt-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
            <div className="sm:col-span-2 lg:col-span-1">
              <Link to="/" aria-label="AppYieldo home" className="inline-block"><Logo variant="light" size={44} /></Link>
              <p className="mt-4 max-w-[34ch] text-ivory/90">{f.blurb}</p>
              <div className="mt-5 flex gap-3">
                {[['Facebook', Facebook], ['Twitter', Twitter], ['LinkedIn', Linkedin]].map(([n, Ic]) => (
                  <a key={n} href="#" aria-label={n} className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-cream/40 text-ivory transition-colors hover:border-lemon hover:bg-lemon hover:text-aubergine">
                    <Ic className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h3 className={colTitle}>{f.servicesTitle}</h3>
              <ul className="space-y-2.5">{f.services.map((x) => <li key={x} className="text-ivory/90">{x}</li>)}</ul>
            </div>
            <nav aria-label={f.quickTitle}>
              <h3 className={colTitle}>{f.quickTitle}</h3>
              <ul className="space-y-2.5">{f.quick.map((l) => <li key={l.name}><Link to={l.href} className={linkCls}>{l.name}</Link></li>)}</ul>
            </nav>
            <div>
              <h3 className={colTitle}>{f.contactTitle}</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-rose" aria-hidden="true" />
                  <a href={`mailto:${f.email}`} className="break-all text-ivory/90 underline-offset-4 hover:text-lemon hover:underline">{f.email}</a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-rose" aria-hidden="true" />
                  <p className="text-ivory/90">{f.address}</p>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-rose" aria-hidden="true" />
                  <p className="text-ivory/90">{f.hours[0]}<br />{f.hours[1]}</p>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* oversized, cropped wordmark */}
        <div aria-hidden="true" className="pointer-events-none relative h-[13.5vw] select-none overflow-hidden">
          <p className="absolute inset-x-0 top-0 whitespace-nowrap text-center font-display text-[20.5vw] font-extrabold leading-[0.82] tracking-[-0.05em] text-cream/[0.14]">
            AppYieldo
          </p>
        </div>
      </div>

      {/* bottom strip */}
      <div className="bg-aubergine">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-5 text-sm text-ivory/90 sm:flex-row md:px-8">
          <p>&copy; {year} AppYieldo. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <p>{f.built}</p>
            <button type="button" onClick={toTop} className="inline-flex items-center gap-2 rounded-full border-2 border-cream/40 px-4 py-2 font-display font-bold text-ivory transition-colors hover:border-lemon hover:bg-lemon hover:text-aubergine">
              Back to top <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
