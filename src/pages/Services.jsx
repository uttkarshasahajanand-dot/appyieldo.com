import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import AnimatedSection from '../components/AnimatedSection'
import { Mark, SectionTitle } from '../components/Ui'
import { Section, Card, BulletList, AdBanner, StatBand } from '../components/Blocks'
import usePageTitle from '../hooks/usePageTitle'
import { O } from '../content/original'

export default function Services() {
  const sv = O.services
  usePageTitle('Services')
  return (
    <>
      <PageHero eyebrow={sv.badge} deco="b" title={sv.title}>
        <p>{sv.lead}</p>
      </PageHero>

      <Section tone="ivory" aria-labelledby="engine-title">
        <SectionTitle align="center" text={sv.engineLead}><span id="engine-title">Complete <Mark color="lemon">Growth Engine</Mark></span></SectionTitle>
        <div className="mt-12">
          <AdBanner ad={sv.ad} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sv.cards.map((s, i) => (
              <AnimatedSection key={s.title} delay={(i % 3) * 0.08} className="h-full">
                <div className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border-2 border-line bg-white shadow-soft transition-colors duration-300 hover:border-plum/60">
                  <img src={s.image} alt={s.title} loading="lazy" width="400" height="300" className="h-48 w-full object-cover" />
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-2xl font-extrabold text-deep">{s.title}</h3>
                    <p className="mt-3">{s.description}</p>
                    <BulletList items={s.features} className="mt-5 flex-1" />
                    <p className="mt-6 inline-block self-start rounded-full bg-rose px-4 py-1.5 font-display text-sm font-bold text-aubergine">{s.price}</p>
                    <Link to={s.link} className="btn btn-plum mt-5 w-full">{sv.learn}</Link>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </Section>

      <section className="on-dark bg-plum py-16 text-ivory md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionTitle tone="dark" align="center" text={sv.processLead}>Our <span className="text-lemon">Proven Process</span></SectionTitle>
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sv.process.map((p, i) => (
              <li key={p.step}>
                <AnimatedSection delay={(i % 3) * 0.08} className="h-full">
                  <div className="h-full rounded-[1.75rem] bg-ivory p-6 text-body">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-rose font-display text-lg font-extrabold text-aubergine">{p.step}</span>
                    <h3 className="mt-5 font-display text-xl font-extrabold text-deep">{p.title}</h3>
                    <p className="mt-2">{p.description}</p>
                  </div>
                </AnimatedSection>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Section tone="mist">
        <SectionTitle align="center" text={sv.whyLead}>Why Choose <Mark color="lemon">AppYieldo?</Mark></SectionTitle>
        <div className="mt-12 space-y-8">
          <StatBand items={sv.whyStats.map(([value, label]) => ({ value, label }))} />
          <div className="grid gap-6 md:grid-cols-3">
            {sv.whyItems.map((w, i) => (
              <AnimatedSection key={w.title} delay={i * 0.08} className="h-full">
                <Card className="text-center">
                  <h3 className="font-display text-xl font-extrabold text-deep">{w.title}</h3>
                  <p className="mt-2">{w.desc}</p>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </Section>
    </>
  )
}
