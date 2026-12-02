import { useParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import AnimatedSection from '../components/AnimatedSection'
import CtaBand from '../components/CtaBand'
import { ButtonLink } from '../components/Ui'
import { Section, CardBlock } from '../components/Blocks'
import usePageTitle from '../hooks/usePageTitle'
import { getService } from '../content/services'
import { O } from '../content/original'
import NotFound from './NotFound'

// Intro images exactly as used in the Admontra source (search arbitrage and monetisation only).
const introImage = {
  'search-arbitrage': { src: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=1200&auto=format&fit=crop', alt: 'Search arbitrage analytics' },
  monetisation: { src: 'https://images.unsplash.com/photo-1558522195-e1201b090344?q=80&w=1200&auto=format&fit=crop', alt: 'Monetisation dashboard', fallback: 'https://images.unsplash.com/photo-1558522195-e1201b090344?q=80&w=1200&auto=format&fit=crop' },
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const s = getService(slug)
  const d = O.detail[slug]
  usePageTitle(d && s ? d.title : 'Page not found')
  if (!s || !d) return <NotFound />
  const img = introImage[slug]

  return (
    <>
      <PageHero eyebrow={d.badge} deco="c" title={d.title}>
        <p>{d.lead}</p>
      </PageHero>

      {d.intro && (
        <Section tone="ivory">
          <div className={`grid items-center gap-12 ${img ? 'lg:grid-cols-2' : ''}`}>
            {img && (
              <AnimatedSection>
                <div className="relative mx-auto max-w-xl">
                  <div className="absolute -bottom-5 -left-5 h-3/4 w-3/4 rounded-t-full bg-rose" aria-hidden="true" />
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    width="1200"
                    height="800"
                    className="relative aspect-[3/2] w-full rounded-[2rem] object-cover"
                    onError={img.fallback ? (e) => { e.currentTarget.src = img.fallback } : undefined}
                  />
                </div>
              </AnimatedSection>
            )}
            <AnimatedSection delay={0.1} direction="left">
              <div className="space-y-4 text-lg">
                {d.intro.map((p) => <p key={p}>{p}</p>)}
              </div>
              {d.start && (
                <div className="mt-8">
                  <ButtonLink to={d.start.to}>{d.start.label}</ButtonLink>
                </div>
              )}
            </AnimatedSection>
          </div>
        </Section>
      )}

      {d.blocks.map((b, i) => (
        <CardBlock key={`${b.heading}-${i}`} block={b} tone={(d.intro ? i % 2 === 0 : i % 2 === 1) ? 'mist' : 'ivory'} />
      ))}

      {d.cta && (
        <CtaBand tone="ivory" eyebrow="" heading={d.cta.title} text={d.cta.text} primary={{ to: d.cta.to, label: d.cta.label }} secondary={null} />
      )}
    </>
  )
}
