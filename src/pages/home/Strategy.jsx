import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Check, Coins, Bell, ArrowRight } from 'lucide-react'
import { SectionTitle, CheckList, Star } from '../../components/Ui'
import { Phone, screens } from '../../components/Phone'
import { strategyIntro, strategyTabs } from '../../content/home'

const chipIcon = { acquire: Download, activate: Check, monetise: Coins, retain: Bell }
const chipLabel = { acquire: 'New installs', activate: 'First session', monetise: 'Ad revenue', retain: 'Come-back reminder' }

export default function Strategy() {
  const [idx, setIdx] = useState(0)
  const refs = useRef([])
  const tab = strategyTabs[idx]
  const Screen = screens[tab.id]
  const ChipIcon = chipIcon[tab.id]

  const onKey = (e) => {
    const n = strategyTabs.length
    let next = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (idx + 1) % n
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (idx - 1 + n) % n
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = n - 1
    if (next !== null) {
      e.preventDefault()
      setIdx(next)
      refs.current[next]?.focus()
    }
  }

  return (
    <section className="bg-ivory py-20 md:py-28" aria-labelledby="strategy-title">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle eyebrow={strategyIntro.eyebrow} text={strategyIntro.text}>
          <span id="strategy-title">{strategyIntro.heading}</span>
        </SectionTitle>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div role="tablist" aria-label="App growth stages" className="grid grid-cols-2 gap-2.5 sm:grid-cols-4" onKeyDown={onKey}>
              {strategyTabs.map((t, i) => {
                const on = i === idx
                return (
                  <button
                    key={t.id}
                    ref={(el) => { refs.current[i] = el }}
                    role="tab"
                    type="button"
                    id={`strategy-tab-${t.id}`}
                    aria-selected={on}
                    aria-controls={`strategy-panel-${t.id}`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => setIdx(i)}
                    className={`flex items-center gap-2.5 rounded-full border-2 px-4 py-3 text-left font-display text-base font-bold transition-all duration-300 ${
                      on ? 'border-plum bg-plum text-ivory shadow-soft' : 'border-plum/40 bg-transparent text-deep hover:border-plum hover:bg-hover'
                    }`}
                  >
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs ${on ? 'bg-lemon text-aubergine' : 'bg-rose text-aubergine'}`}>{i + 1}</span>
                    {t.label}
                  </button>
                )
              })}
            </div>

            <div key={tab.id} role="tabpanel" id={`strategy-panel-${tab.id}`} aria-labelledby={`strategy-tab-${tab.id}`} tabIndex={0} className="mt-9 animate-fade-up rounded-[1.75rem] outline-offset-8">
              <h3 className="font-display text-[clamp(1.7rem,3.2vw,2.5rem)] font-extrabold leading-[1.08] text-deep">{tab.title}</h3>
              <p className="mt-4 max-w-[56ch] text-lg">{tab.text}</p>
              <CheckList items={tab.points} className="mt-6" />
              <Link to={tab.service.to} className="mt-8 inline-flex items-center gap-2 border-b-2 border-plum pb-1 font-display font-bold text-deep transition-colors hover:border-rose hover:text-aubergine">
                Related service: {tab.service.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* phone stage */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto flex h-[540px] w-full max-w-[440px] items-center justify-center overflow-hidden rounded-[3rem] bg-cream">
              <div className="absolute bottom-0 h-[420px] w-[300px] rounded-t-full bg-rose" aria-hidden="true" />
              <Star className="absolute left-8 top-8 h-12 w-12 animate-spin-slow text-lemon" />
              <div className="absolute right-6 top-24 h-16 w-16 rounded-full border-[8px] border-plum" aria-hidden="true" />
              <div className="relative z-10 rotate-[3deg]">
                <Phone>
                  <AnimatePresence mode="wait">
                    <motion.div key={tab.id} className="h-full" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.28 }}>
                      <Screen />
                    </motion.div>
                  </AnimatePresence>
                </Phone>
              </div>
              <div className="absolute bottom-16 left-3 z-20 animate-float sm:left-6" style={{ '--r': '-3deg' }}>
                <div className="flex items-center gap-2.5 rounded-full border-2 border-plum bg-ivory py-2 pl-2 pr-5 font-display text-[0.9rem] font-bold text-deep shadow-pop">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lemon text-aubergine"><ChipIcon className="h-4 w-4" aria-hidden="true" /></span>
                  {chipLabel[tab.id]}
                </div>
              </div>
              <p className="absolute bottom-4 left-0 right-0 text-center text-xs font-semibold text-deep/80">Illustrative sample screen</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
