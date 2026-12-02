import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Shield, Award, Clock, MessageCircle, Search, Share2, Target, DollarSign, BarChart3, Rocket, Brain, Zap, TrendingUp, MousePointer } from 'lucide-react'
import HeroArt from '../components/HeroArt'
import AnimatedSection from '../components/AnimatedSection'
import CtaBand from '../components/CtaBand'
import { ButtonLink, Mark, Eyebrow, SectionTitle } from '../components/Ui'
import { Section, Card, BulletList, TrustChips, AdBanner, StatBand, Testimonials } from '../components/Blocks'
import usePageTitle from '../hooks/usePageTitle'
import { O } from '../content/original'
import { process, whyUs } from '../content/extra'

const svcIcons = [Search, Share2, Target, DollarSign, BarChart3, Rocket]
const whyIcons = [Award, Clock, MessageCircle]
const procIcons = [Search, Brain, Zap, TrendingUp]
const engineIcons = [Target, Search, MousePointer, DollarSign]

export default function Home() {
  usePageTitle('')
  const h = O.home
  return (
    <>
      <section className="relative overflow-hidden bg-mist pb-14 pt-32 md:pb-24 md:pt-40" aria-labelledby="hero-title">
        <div className="paper-dots pointer-events-none absolute -left-10 top-24 hidden h-56 w-56 opacity-70 md:block" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-12 lg:gap-6">
          <motion.div className="lg:col-span-6" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <Eyebrow className="mb-6 rounded-full border-2 border-plum bg-ivory px-4 py-2">{h.badge}</Eyebrow>
            <h1 id="hero-title" className="font-display text-[clamp(3rem,7.2vw,6rem)] font-extrabold leading-[0.96] text-deep">
              Scale <Mark color="lemon">Revenue</Mark> With Performance Marketing
            </h1>
            <p className="mt-7 max-w-[54ch] text-lg text-body md:text-xl">
              Search Arbitrage, Social Media, Digital Marketing and Monetisation — executed by experts, measured daily, and optimized for ROAS, CPA and LTV.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <ButtonLink to="/contact" variant="plum">Get Free Growth Audit</ButtonLink>
              <ButtonLink to="/service" variant="outline" arrow={false}>Explore Services</ButtonLink>
            </div>
            <TrustChips items={h.trust} icons={[Shield, Award, Clock]} className="mt-10" />
          </motion.div>
          <motion.div className="lg:col-span-6" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>
            <HeroArt />
          </motion.div>
        </div>
      </section>

      <Section tone="ivory" aria-labelledby="growth-title">
        <SectionTitle align="center" text={h.growth.lead}><span id="growth-title">Complete <Mark color="lemon">Growth Engine</Mark></span></SectionTitle>
        <div className="mt-12">
          <AdBanner ad={h.growth.ad} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {h.growth.cards.map((s, i) => {
              const Icon = svcIcons[i]
              return (
                <AnimatedSection key={s.title} delay={(i % 3) * 0.08} className="h-full">
                  <div className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border-2 border-line bg-white shadow-soft transition-colors duration-300 hover:border-plum/60">
                    <img src={s.image} alt={s.title} loading="lazy" width="400" height="300" className="h-48 w-full object-cover" />
                    <div className="flex flex-1 flex-col p-6">
                      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-plum text-lemon"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                      <h3 className="mt-4 text-center font-display text-xl font-extrabold text-deep">{s.title}</h3>
                      <p className="mt-2 text-center">{s.description}</p>
                      <BulletList items={s.features} className="mt-5 flex-1" />
                      <div className="mt-6 border-t-2 border-line pt-5">
                        <Link to={s.link} className="btn btn-plum w-full">Learn More</Link>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <SectionTitle align="center" text={h.why.lead}>Why Choose <Mark color="lemon">AppYieldo?</Mark></SectionTitle>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {whyUs.map((w, i) => {
            const Icon = whyIcons[i]
            return (
              <AnimatedSection key={w.title} delay={i * 0.1} className="h-full">
                <Card className="text-center">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose text-aubergine"><Icon className="h-8 w-8" aria-hidden="true" /></span>
                  <h3 className="mt-5 font-display text-2xl font-extrabold text-deep">{w.title}</h3>
                  <p className="mt-3">{w.text}</p>
                </Card>
              </AnimatedSection>
            )
          })}
        </div>
      </Section>

      <section className="on-dark bg-plum py-16 text-ivory md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionTitle tone="dark" align="center" text={h.process.lead}>Our <span className="text-lemon">Proven Process</span></SectionTitle>
          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {process.map((p, i) => {
              const Icon = procIcons[i]
              return (
                <li key={p.n}>
                  <AnimatedSection delay={i * 0.08} className="h-full">
                    <div className="h-full rounded-[1.75rem] bg-ivory p-6 text-body">
                      <div className="flex items-center justify-between">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-rose text-aubergine"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                        <span className="font-display text-2xl font-extrabold text-deep">{p.n}</span>
                      </div>
                      <h3 className="mt-5 font-display text-xl font-extrabold text-deep">{p.title}</h3>
                      <p className="mt-2">{p.text}</p>
                    </div>
                  </AnimatedSection>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <Section tone="ivory">
        <SectionTitle align="center" text={h.engineHead.lead}>Complete <Mark color="lemon">Revenue Engine</Mark></SectionTitle>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {h.engine.map((f, i) => {
            const Icon = engineIcons[i]
            return (
              <AnimatedSection key={f.title} delay={i * 0.08} className="h-full">
                <Card className="text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-lemon text-aubergine"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                  <h3 className="mt-4 font-display text-xl font-extrabold text-deep">{f.title}</h3>
                  <p className="mt-2">{f.description}</p>
                  <img src={f.image} alt={f.title} loading="lazy" width="300" height="200" className="mt-5 h-32 w-full rounded-2xl object-cover" />
                </Card>
              </AnimatedSection>
            )
          })}
        </div>
      </Section>

      <Testimonials tone="mist" items={h.testimonials} title={<>Client <Mark color="lemon">Success Stories</Mark></>} text={h.stories.lead} />

      <Section tone="ivory">
        <StatBand items={h.stats.map((x) => ({ value: x.number, label: x.label }))} />
      </Section>

      <CtaBand tone="ivory" eyebrow="" heading={O.cta.title} text={O.cta.text} primary={{ to: '/contact', label: O.cta.primary }} secondary={{ to: '/service', label: O.cta.secondary }} />
    </>
  )
}
