import PageHero from '../components/PageHero'
import AnimatedSection from '../components/AnimatedSection'
import QuoteForm from '../components/QuoteForm'
import { Section, BulletList } from '../components/Blocks'
import usePageTitle from '../hooks/usePageTitle'
import { O } from '../content/original'

export default function Quote() {
  const g = O.quoteGeneral
  usePageTitle(g.title)
  const fields = [
    { name: 'name', label: g.namePh, placeholder: g.namePh, required: true },
    { name: 'email', label: g.emailPh, placeholder: g.emailPh, required: true, type: 'email' },
    { name: 'website', label: g.websitePh, placeholder: g.websitePh },
    { name: 'budget', label: g.budgetLabel, select: g.budgetLabel, options: g.budgetOptions },
    { name: 'goals', label: g.goalPh, placeholder: g.goalPh },
    { name: 'channels', label: g.channelsLabel, checks: g.channels },
    { name: 'message', label: g.messagePh, placeholder: g.messagePh, textarea: true },
  ]
  return (
    <>
      <PageHero eyebrow="" deco="a" title={g.title}>
        <p>{g.lead}</p>
      </PageHero>
      <Section tone="ivory">
        <div className="grid items-start gap-10 md:grid-cols-2">
          <AnimatedSection>
            <h2 className="font-display text-3xl font-extrabold text-deep">{g.includesTitle}</h2>
            <BulletList items={g.includes} className="mt-6" />
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <QuoteForm fields={fields} submit={g.submit} note={g.note} formLabel={g.title} />
          </AnimatedSection>
        </div>
      </Section>
    </>
  )
}
