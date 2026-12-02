import { Target, Eye, TrendingUp, DollarSign } from 'lucide-react'
import PageHero from '../components/PageHero'
import AnimatedSection from '../components/AnimatedSection'
import CtaBand from '../components/CtaBand'
import { Star, SectionTitle } from '../components/Ui'
import { Section, Card, StatBand, Testimonials } from '../components/Blocks'
import usePageTitle from '../hooks/usePageTitle'
import { O } from '../content/original'

export default function About() {
  const a = O.about
  usePageTitle('About')
  return (
    <>
      <PageHero eyebrow={a.badge} deco="a" title={a.title}>
        <p>{a.lead}</p>
      </PageHero>

      <Section tone="ivory">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <AnimatedSection>
            <h2 className="font-display text-[clamp(2rem,4.3vw,3.4rem)] font-extrabold leading-[1.04] text-deep">{a.whoTitle}</h2>
            <p className="mt-6 text-lg">{a.who1}</p>
            <p className="mt-5 text-lg">{a.who2}</p>
            <dl className="mt-8 grid grid-cols-2 gap-4">
              {a.stats.map(([value, label]) => (
                <div key={label} className="rounded-[1.5rem] border-2 border-line bg-white p-4 text-center shadow-soft">
                  <dd className="font-display text-4xl font-extrabold text-plum">{value}</dd>
                  <dt className="mt-1 font-semibold text-deep">{label}</dt>
                </div>
              ))}
            </dl>
          </AnimatedSection>
          <AnimatedSection delay={0.1} direction="left">
            <div className="relative mx-auto max-w-xl">
              <div className="absolute -bottom-5 -right-5 h-3/4 w-3/4 rounded-t-full bg-rose" aria-hidden="true" />
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop"
                alt="Our Digital Marketing Team"
                loading="lazy"
                width="600"
                height="400"
                className="relative aspect-[3/2] w-full rounded-[2rem] object-cover"
                onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&h=400&fit=crop' }}
              />
              <div className="absolute right-2 -top-4 flex sm:-right-3 items-center gap-2 rounded-2xl border-2 border-plum bg-white p-3 shadow-pop">
                <TrendingUp className="h-6 w-6 text-plum" aria-hidden="true" />
                <div><p className="font-display font-extrabold text-deep">{a.roas.value}</p><p className="text-sm">{a.roas.label}</p></div>
              </div>
              <div className="absolute -bottom-4 left-2 flex sm:-left-3 items-center gap-2 rounded-2xl border-2 border-plum bg-white p-3 shadow-pop">
                <DollarSign className="h-6 w-6 text-plum" aria-hidden="true" />
                <div><p className="font-display font-extrabold text-deep">{a.revenue.value}</p><p className="text-sm">{a.revenue.label}</p></div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </Section>

      <Section tone="mist">
        <SectionTitle align="center" text={a.valuesLead}>{a.valuesTitle}</SectionTitle>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {a.values.map((v, i) => (
            <AnimatedSection key={v.title} delay={i * 0.07} className="h-full">
              <Card>
                <span className="font-display text-sm font-extrabold text-plum">0{i + 1}</span>
                <h3 className="mt-3 font-display text-xl font-extrabold text-deep">{v.title}</h3>
                <p className="mt-2">{v.description}</p>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </Section>

      <section className="on-dark relative overflow-hidden bg-plum py-16 text-ivory md:py-24">
        <Star className="absolute right-[6%] top-8 h-14 w-14 animate-spin-slow text-lemon" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-2 md:px-8">
          {[[a.mission, Target], [a.vision, Eye]].map(([m, Icon], i) => (
            <AnimatedSection key={m.title} delay={i * 0.1}>
              <div className="text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-lemon text-aubergine"><Icon className="h-8 w-8" aria-hidden="true" /></span>
                <h2 className="mt-6 font-display text-4xl font-extrabold text-ivory">{m.title}</h2>
                <p className="mt-5 text-lg text-ivory/90">
                  {m.pre} <strong className="font-extrabold text-lemon">{m.em}</strong>{m.post.startsWith(',') ? '' : ' '}{m.post}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      <Section tone="ivory">
        <SectionTitle align="center" text={a.teamLead}>{a.teamTitle}</SectionTitle>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {a.team.map((m, i) => (
            <AnimatedSection key={m.name} delay={i * 0.08} className="h-full">
              <Card className="text-center">
                <img src={m.image} alt={m.name} loading="lazy" width="300" height="300" className="mx-auto h-28 w-28 rounded-full border-4 border-rose object-cover" />
                <h3 className="mt-5 font-display text-xl font-extrabold text-deep">{m.name}</h3>
                <p className="font-display font-bold text-plum">{m.role}</p>
                <p className="mt-1 text-sm font-semibold text-deep">{m.expertise}</p>
                <p className="mt-3">{m.description}</p>
              </Card>
            </AnimatedSection>
          ))}
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {a.areas.map((x, i) => (
            <AnimatedSection key={x.title} delay={i * 0.08} className="h-full">
              <div className={`h-full rounded-[1.75rem] border-2 border-plum p-6 ${i % 2 ? 'bg-lemon' : 'bg-cream'}`}>
                <h3 className="font-display text-xl font-extrabold text-deep">{x.title}</h3>
                <p className="mt-2 text-aubergine">{x.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </Section>

      <Section tone="mist">
        <SectionTitle align="center" text={a.achievementsLead}>{a.achievementsTitle}</SectionTitle>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {a.achievements.map((x, i) => (
            <AnimatedSection key={x.title} delay={i * 0.07} className="h-full">
              <Card>
                <h3 className="font-display text-xl font-extrabold text-plum">{x.title}</h3>
                <p className="mt-2">{x.description}</p>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </Section>

      <Testimonials tone="ivory" items={a.testimonials} title={a.testimonialsTitle} />

      <CtaBand tone="ivory" eyebrow="" heading="Ready to Scale Your Business?" text={O.cta.text} primary={{ to: '/contact', label: O.cta.primary }} secondary={{ to: '/service', label: O.cta.secondary }} />
    </>
  )
}
