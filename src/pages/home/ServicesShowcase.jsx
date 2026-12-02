import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { SectionTitle, Frame, sized } from '../../components/Ui'
import { services } from '../../content/services'
import { servicesIntro } from '../../content/home'

const themes = [
  { bg: 'bg-plum', text: 'text-ivory', sub: 'text-ivory/90', chip: 'border-cream/40 text-cream', btn: 'btn-lemon', num: 'text-lemon', dark: true },
  { bg: 'bg-rose', text: 'text-aubergine', sub: 'text-aubergine', chip: 'border-aubergine/40 text-aubergine', btn: 'btn-plum', num: 'text-deep', dark: false },
  { bg: 'bg-aubergine', text: 'text-ivory', sub: 'text-ivory/90', chip: 'border-cream/40 text-cream', btn: 'btn-rose', num: 'text-rose', dark: true },
  { bg: 'bg-lemon', text: 'text-aubergine', sub: 'text-aubergine', chip: 'border-aubergine/40 text-aubergine', btn: 'btn-plum', num: 'text-deep', dark: false },
]

function Panel({ s, i, active, setActive }) {
  const t = themes[i]
  const on = active === i
  const Icon = s.icon
  return (
    <article
      onMouseEnter={() => setActive(i)}
      onFocusCapture={() => setActive(i)}
      onClick={() => setActive(i)}
      className={`relative overflow-hidden rounded-[2rem] ${t.bg} ${t.text} ${t.dark ? 'on-dark' : ''} transition-[flex-grow] duration-700 ease-[cubic-bezier(.65,0,.2,1)] lg:min-h-[560px] ${on ? 'lg:flex-[4_1_0%]' : 'lg:flex-[1_1_0%]'}`}
    >
      {/* collapsed label (desktop) */}
      <div className={`absolute inset-0 hidden flex-col items-center justify-between py-8 transition-opacity duration-300 lg:flex ${on ? 'pointer-events-none opacity-0' : 'opacity-100'}`} aria-hidden="true">
        <span className={`font-display text-lg font-extrabold ${t.num}`}>0{i + 1}</span>
        <span className="vertical-text font-display text-2xl font-extrabold">{s.title}</span>
        <Icon className="h-7 w-7" />
      </div>

      {/* expanded content (always visible on mobile) */}
      <div className={`relative p-7 transition-opacity duration-500 lg:absolute lg:inset-y-0 lg:left-0 lg:w-[540px] lg:p-10 ${on ? 'lg:opacity-100' : 'lg:pointer-events-none lg:opacity-0'}`}>
        <div className="flex items-center justify-between">
          <span className={`font-display text-lg font-extrabold ${t.num}`}>0{i + 1}</span>
          <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${t.dark ? 'bg-ivory/15' : 'bg-ivory/55'}`}><Icon className="h-6 w-6" aria-hidden="true" /></span>
        </div>
        <h3 className={`mt-10 font-display text-[2rem] font-extrabold leading-[1.05] lg:mt-16 lg:text-[2.6rem] ${t.dark ? 'text-ivory' : 'text-aubergine'}`}>{s.title}</h3>
        <p className={`mt-4 max-w-[38ch] text-[1.05rem] ${t.sub}`}>{s.cardText}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {s.highlights.map((h) => <li key={h} className={`rounded-full border-2 px-3.5 py-1 text-sm font-semibold ${t.chip}`}>{h}</li>)}
        </ul>
        <Link to={s.path} className={`btn ${t.btn} mt-8`}>
          Explore {s.title} <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
        </Link>
      </div>

      {/* image (wide screens, expanded) */}
      <div className={`pointer-events-none absolute bottom-0 right-8 hidden w-[200px] transition-all duration-700 xl:block ${on ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} aria-hidden="true">
        <Frame src={sized(s.image, 400, 560)} alt="" shape="arch" className="h-[330px]" />
      </div>
    </article>
  )
}

export default function ServicesShowcase() {
  const [active, setActive] = useState(0)
  return (
    <section className="bg-mist py-20 md:py-28" aria-labelledby="services-title">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-12 grid items-end gap-6 lg:grid-cols-12">
          <SectionTitle eyebrow={servicesIntro.eyebrow} className="lg:col-span-7" text={servicesIntro.text}>
            <span id="services-title">Everything your app needs to grow and earn.</span>
          </SectionTitle>
        </div>
        <div className="flex flex-col gap-4 lg:flex-row">
          {services.map((s, i) => <Panel key={s.slug} s={s} i={i} active={active} setActive={setActive} />)}
        </div>
      </div>
    </section>
  )
}
