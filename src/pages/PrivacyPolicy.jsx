import PageHero from '../components/PageHero'
import AnimatedSection from '../components/AnimatedSection'
import { Section } from '../components/Blocks'
import usePageTitle from '../hooks/usePageTitle'
import { privacySections } from '../content/extra'
import { O } from '../content/original'

export default function PrivacyPolicy() {
  usePageTitle('Privacy Policy')
  const contact = O.contact.info
  const email = contact.find((i) => i.title === 'Email').details[0]
  const address = contact.find((i) => i.title === 'Address').details.join(', ')
  return (
    <>
      <PageHero eyebrow="" deco="a" title="Privacy Policy">
        <p>Last updated: {new Date().toLocaleDateString()}</p>
      </PageHero>
      <Section tone="ivory">
        <div className="mx-auto max-w-4xl space-y-6">
          {privacySections.map((s, i) => (
            <AnimatedSection key={s.h}>
              <section aria-labelledby={`privacy-${i + 1}`} className="rounded-[1.75rem] border-2 border-line bg-white p-6 shadow-soft md:p-8">
                <h2 id={`privacy-${i + 1}`} className="font-display text-2xl font-extrabold text-deep">{s.h}</h2>
                {s.p?.map((t) => <p key={t} className="mt-3">{t}</p>)}
                {s.list && (
                  <ul className="mt-3 list-disc space-y-1.5 pl-6 marker:text-plum">
                    {s.list.map((l) => <li key={l}>{l}</li>)}
                  </ul>
                )}
              </section>
            </AnimatedSection>
          ))}
          <AnimatedSection>
            <section aria-labelledby="privacy-10" className="rounded-[1.75rem] border-2 border-plum bg-cream p-6 md:p-8">
              <h2 id="privacy-10" className="font-display text-2xl font-extrabold text-deep">10. Contact Us</h2>
              <p className="mt-3 text-aubergine">{O.privacy.contactLead}</p>
              <div className="mt-4 rounded-2xl bg-white p-4 text-body">
                <p><strong className="text-deep">Email:</strong> <a href={`mailto:${email}`} className="underline underline-offset-4 hover:text-plum">{email}</a></p>
                <p><strong className="text-deep">Phone:</strong> {O.privacy.phone}</p>
                <p><strong className="text-deep">Address:</strong> {address}</p>
              </div>
            </section>
          </AnimatedSection>
        </div>
      </Section>
    </>
  )
}
