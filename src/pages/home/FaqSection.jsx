import AnimatedSection from '../../components/AnimatedSection'
import Accordion from '../../components/Accordion'
import { ButtonLink, Eyebrow } from '../../components/Ui'
import { faqs } from '../../content/site'
import { faqIntro } from '../../content/home'

export default function FaqSection({ tone = 'cream' }) {
  return (
    <section className={`${tone === 'ivory' ? 'bg-ivory' : 'bg-mist'} py-20 md:py-28`} aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <AnimatedSection>
              <Eyebrow className="mb-5">{faqIntro.eyebrow}</Eyebrow>
              <h2 id="faq-title" className="font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold leading-[1.05] text-deep">{faqIntro.heading}</h2>
              <p className="mt-5 max-w-[34ch]">{faqIntro.text}</p>
              <div className="mt-7"><ButtonLink to="/contact" variant="plum">Ask us directly</ButtonLink></div>
            </AnimatedSection>
          </div>
        </div>
        <div className="lg:col-span-8">
          <Accordion items={faqs.slice(0, 7)} idPrefix="home-faq" />
        </div>
      </div>
    </section>
  )
}
