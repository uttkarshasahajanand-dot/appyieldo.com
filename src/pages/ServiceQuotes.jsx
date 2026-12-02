import PageHero from '../components/PageHero'
import AnimatedSection from '../components/AnimatedSection'
import CtaBand from '../components/CtaBand'
import QuoteForm from '../components/QuoteForm'
import { SectionTitle } from '../components/Ui'
import { Section, Card, BulletList, MiniLabel, StatBand } from '../components/Blocks'
import usePageTitle from '../hooks/usePageTitle'
import { O } from '../content/original'

function ServiceQuote({ cfg }) {
  usePageTitle(cfg.title)
  let tone = 0
  const next = () => (tone++ % 2 === 0 ? 'ivory' : 'mist')
  return (
    <>
      <PageHero eyebrow={cfg.badge} deco="b" title={cfg.title}>
        <p>{cfg.lead}</p>
      </PageHero>

      <Section tone={next()}>
        <SectionTitle align="center" text={cfg.partnersLead}>{cfg.partnersTitle}</SectionTitle>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cfg.partners.map((p, i) => (
            <AnimatedSection key={p.name} delay={(i % 3) * 0.07} className="h-full">
              <Card>
                <h3 className="font-display text-xl font-extrabold text-deep">{p.name}</h3>
                <p className="mt-2">{p.description}</p>
                <MiniLabel className="mt-5">{cfg.featuresLabel}</MiniLabel>
                <BulletList items={p.features} className="mt-3" />
                <MiniLabel className="mt-5">{cfg.benefitsLabel}</MiniLabel>
                <BulletList items={p.benefits} className="mt-3" />
                {p.stats && (
                  <>
                    <MiniLabel className="mt-5">{cfg.statsLabel}</MiniLabel>
                    <BulletList items={p.stats} className="mt-3" />
                  </>
                )}
                {p.revenue && <p className="mt-5 inline-block rounded-full bg-rose px-4 py-1.5 font-display text-sm font-bold text-aubergine">{p.revenue}</p>}
              </Card>
            </AnimatedSection>
          ))}
        </div>
        <div className="mt-10">
          <StatBand items={cfg.stats} />
        </div>
      </Section>

      {cfg.strategies && (
        <Section tone={next()}>
          <SectionTitle align="center" text={cfg.frameworkLead}>{cfg.frameworkTitle}</SectionTitle>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {cfg.strategies.map((s, i) => (
              <AnimatedSection key={s.title} delay={(i % 2) * 0.07} className="h-full">
                <Card>
                  <h3 className="font-display text-xl font-extrabold text-deep">{s.title}</h3>
                  <p className="mt-2">{s.description}</p>
                  <BulletList items={s.features} className="mt-4" />
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </Section>
      )}

      <Section tone={next()}>
        <div className="mx-auto max-w-3xl">
          <SectionTitle align="center" text={cfg.formLead}>{cfg.formTitle}</SectionTitle>
          <AnimatedSection className="mt-10">
            <QuoteForm fields={cfg.fields} submit={cfg.submit} note={cfg.note} formLabel={cfg.formTitle} />
          </AnimatedSection>
        </div>
      </Section>

      <Section tone={next()}>
        <SectionTitle align="center" text={cfg.whyLead}>{cfg.whyTitle}</SectionTitle>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cfg.why.map((w, i) => (
            <AnimatedSection key={w.title} delay={i * 0.07} className="h-full">
              <Card className="text-center">
                <h3 className="font-display text-xl font-extrabold text-deep">{w.title}</h3>
                <p className="mt-2">{w.description}</p>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </Section>

      <CtaBand tone="ivory" eyebrow="" heading={cfg.cta.title} text={cfg.cta.text} primary={{ to: '/contact', label: cfg.cta.primary }} secondary={{ to: '/contact', label: cfg.cta.secondary }} />
    </>
  )
}

export const SearchArbitrageQuote = () => <ServiceQuote cfg={O.quoteSearch} />
export const SocialMediaMarketingQuote = () => <ServiceQuote cfg={O.quoteSocial} />
export const MonetisationQuote = () => <ServiceQuote cfg={O.quoteMonetisation} />
