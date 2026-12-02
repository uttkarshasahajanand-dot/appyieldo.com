import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import AnimatedSection from '../../components/AnimatedSection'
import { SectionTitle } from '../../components/Ui'
import { process } from '../../content/site'
import { processIntro } from '../../content/home'

export default function Process() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 70%'] })
  const p = useTransform(scrollYProgress, [0, 1], [0, 1])
  const progress = reduce ? 1 : p
  return (
    <section className="on-dark overflow-hidden bg-aubergine py-20 text-ivory md:py-28" aria-labelledby="process-title">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle tone="dark" eyebrow={processIntro.eyebrow} text={processIntro.text}>
          <span id="process-title">{processIntro.heading}</span>
        </SectionTitle>

        <div ref={ref} className="relative mt-16 lg:mt-20">
          {/* horizontal line (lg) */}
          <div className="absolute left-0 right-0 top-[7.75rem] hidden h-[3px] bg-cream/20 lg:block" aria-hidden="true">
            <motion.div className="h-full origin-left bg-lemon" style={{ scaleX: progress }} />
          </div>
          {/* vertical line (below lg) */}
          <div className="absolute bottom-0 left-[1.05rem] top-0 w-[3px] bg-cream/20 lg:hidden" aria-hidden="true">
            <motion.div className="h-full origin-top bg-lemon" style={{ scaleY: progress }} />
          </div>

          <ol className="grid gap-12 lg:grid-cols-4 lg:gap-8">
            {process.map((s, i) => {
              const Icon = s.icon
              return (
                <li key={s.title} className="relative pl-14 lg:pl-0">
                  <AnimatedSection delay={i * 0.08}>
                    <div className="hidden h-28 items-end lg:flex">
                      <span className={`font-display text-[7rem] font-extrabold leading-[0.8] ${i % 2 ? 'text-lemon' : 'text-rose'}`}>0{i + 1}</span>
                    </div>
                    {/* node */}
                    <span className="absolute left-0 top-1 flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-lemon bg-aubergine font-display text-sm font-extrabold text-lemon lg:hidden">{i + 1}</span>
                    <span className="mt-0 hidden h-6 items-center lg:flex" aria-hidden="true">
                      <span className="h-5 w-5 rounded-full border-[3px] border-lemon bg-aubergine" />
                    </span>
                    <div className="mt-4 flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ivory/12 text-rose"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                      <h3 className="font-display text-3xl font-extrabold text-ivory">{s.title}</h3>
                    </div>
                    <p className="mt-3 max-w-[34ch] text-ivory/90">{s.text}</p>
                  </AnimatedSection>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
