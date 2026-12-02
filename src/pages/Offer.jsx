import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import AnimatedSection from '../components/AnimatedSection'
import Accordion from '../components/Accordion'
import { ButtonLink, SectionTitle } from '../components/Ui'
import { Section, BulletList } from '../components/Blocks'
import usePageTitle from '../hooks/usePageTitle'
import { offerBullets, offerTiers, offerFaqs } from '../content/extra'

export default function Offer() {
  usePageTitle('Growth & Monetisation Blueprint')
  return (
    <>
      <PageHero eyebrow="" deco="a" title="Growth & Monetisation Blueprint">
        <p>A step-by-step plan to acquire users, increase conversions, and maximize revenue across paid, organic, CRO, and affiliates.</p>
      </PageHero>

      <Section tone="ivory">
        <div className="grid items-start gap-12 md:grid-cols-2">
          <AnimatedSection>
            <h2 className="font-display text-3xl font-extrabold text-deep">What you get</h2>
            <BulletList items={offerBullets} className="mt-6" />
            <div className="mt-8">
              <ButtonLink to="/contact">Get Your Blueprint</ButtonLink>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1} direction="left">
            <div className="relative mx-auto max-w-xl">
              <div className="absolute -bottom-5 -right-5 h-3/4 w-3/4 rounded-t-full bg-rose" aria-hidden="true" />
              <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=700&fit=crop" alt="Growth Plan" loading="lazy" width="1200" height="700" className="relative w-full rounded-[2rem] object-cover" />
            </div>
          </AnimatedSection>
        </div>
      </Section>

      <Section tone="mist">
        <SectionTitle align="center">Plans</SectionTitle>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {offerTiers.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 0.08} className="h-full">
              <div className={`flex h-full flex-col rounded-[1.75rem] border-2 border-plum p-6 shadow-soft ${i === 1 ? 'bg-lemon' : 'bg-white'}`}>
                <h3 className="font-display text-xl font-extrabold text-deep">{t.name}</h3>
                <p className="mt-1 font-display text-4xl font-extrabold text-plum">{t.price}</p>
                <BulletList items={t.items} className="mt-5 flex-1" />
                <Link to="/contact" className="btn btn-plum mt-6 w-full">Choose {t.name}</Link>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </Section>

      <Section tone="ivory">
        <div className="mx-auto max-w-3xl">
          <SectionTitle align="center">FAQ</SectionTitle>
          <div className="mt-10">
            <Accordion items={offerFaqs} idPrefix="offer-faq" />
          </div>
        </div>
      </Section>
    </>
  )
}
