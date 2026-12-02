import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Linkedin, Send } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import PageHero from '../components/PageHero'
import DemoSuccess from '../components/DemoSuccess'
import Accordion from '../components/Accordion'
import { Star, Squiggle, SectionTitle } from '../components/Ui'
import { Section } from '../components/Blocks'
import { Field } from '../components/Field'
import { useForm, v } from '../hooks/useForm'
import usePageTitle from '../hooks/usePageTitle'
import { O } from '../content/original'
import { contactFaqs } from '../content/extra'
import { DEMO_NOTE } from '../brand'

const icons = { Phone, Email: Mail, Address: MapPin, 'Business Hours': Clock }

export default function Contact() {
  const c = O.contact
  usePageTitle('Contact')
  const form = useForm(
    { name: '', email: '', phone: '', company: '', service: '', message: '' },
    {
      name: v.required('Please tell us your name'),
      email: v.email,
      phone: v.phone(true),
      message: v.all(v.required('Please write a short message'), v.max(1500)),
    },
  )
  return (
    <>
      <PageHero eyebrow="" deco="c" title={c.title}>
        <p>{c.lead}</p>
      </PageHero>

      <Section tone="ivory">
        <div className="grid gap-8 lg:grid-cols-12">
          <AnimatedSection direction="right" className="lg:col-span-5">
            <div className="on-dark relative h-full overflow-hidden rounded-[2.5rem] bg-plum p-8 text-ivory md:p-10">
              <Star className="absolute -right-4 -top-4 h-24 w-24 animate-spin-slow text-lemon" />
              <div className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-aubergine/60" aria-hidden="true" />
              <ul className="relative space-y-7">
                {c.info.map((i, k) => {
                  const Ic = icons[i.title] || Mail
                  return (
                    <li key={i.title} className="flex gap-4">
                      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-aubergine ${k % 2 ? 'bg-lemon' : 'bg-rose'}`}><Ic className="h-6 w-6" aria-hidden="true" /></span>
                      <div>
                        <h2 className="font-display text-lg font-bold text-lemon">{i.title}</h2>
                        {i.details.map((x) => (
                          i.title === 'Email'
                            ? <p key={x}><a href={`mailto:${x}`} className="break-all font-display text-lg font-bold text-ivory underline-offset-4 hover:underline">{x}</a></p>
                            : <p key={x} className="text-ivory">{x}</p>
                        ))}
                        <p className="mt-1 text-sm text-cream">{i.description}</p>
                      </div>
                    </li>
                  )
                })}
              </ul>
              <Squiggle className="relative mt-10 w-28 text-rose" strokeWidth={4} />
            </div>
          </AnimatedSection>

          <AnimatedSection direction="left" delay={0.1} className="lg:col-span-7">
            <div className="rounded-[2.5rem] border-2 border-line bg-white p-6 shadow-soft md:p-10">
              <h2 className="font-display text-3xl font-extrabold text-deep">{c.formTitle}</h2>
              <div className="mt-7">
                {form.done ? (
                  <DemoSuccess title="Your message looks good" onReset={form.reset} />
                ) : (
                  <form onSubmit={form.submit} noValidate className="space-y-6" aria-label="Contact form">
                    <div className="grid gap-6 md:grid-cols-2">
                      <Field label={c.fields.name.label} name="name" form={form} required autoComplete="name" placeholder={c.fields.name.placeholder} />
                      <Field label={c.fields.email.label} name="email" type="email" form={form} required autoComplete="email" placeholder={c.fields.email.placeholder} />
                    </div>
                    <div className="grid gap-6 md:grid-cols-2">
                      <Field label={c.fields.phone.label} name="phone" type="tel" form={form} autoComplete="tel" placeholder={c.fields.phone.placeholder} />
                      <Field label={c.fields.company.label} name="company" form={form} autoComplete="organization" placeholder={c.fields.company.placeholder} />
                    </div>
                    <Field label={c.fields.service.label} name="service" as="select" form={form} options={c.services} selectLabel={c.fields.service.placeholder} />
                    <Field label={c.fields.message.label} name="message" as="textarea" form={form} required placeholder={c.fields.message.placeholder} />
                    <button type="submit" className="btn btn-plum w-full sm:w-auto"><Send className="h-5 w-5" aria-hidden="true" /> {c.submit}</button>
                    <p className="text-sm text-body">{DEMO_NOTE}</p>
                  </form>
                )}
              </div>
            </div>
          </AnimatedSection>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <AnimatedSection className="lg:col-span-7">
            <div className="h-full overflow-hidden rounded-[2rem] border-2 border-line bg-white shadow-soft">
              <h2 className="p-6 pb-4 font-display text-2xl font-extrabold text-deep">{c.findUs.title}</h2>
              <iframe title={c.findUs.mapTitle} src={c.findUs.map} loading="lazy" className="h-72 w-full border-0" />
            </div>
          </AnimatedSection>
          <div className="space-y-6 lg:col-span-5">
            <AnimatedSection>
              <div className="rounded-[2rem] border-2 border-line bg-white p-6 shadow-soft">
                <h2 className="font-display text-xl font-extrabold text-deep">{c.followUs}</h2>
                <div className="mt-4 flex gap-3">
                  {[['Facebook', Facebook], ['Twitter', Twitter], ['LinkedIn', Linkedin]].map(([n, Ic]) => (
                    <a key={n} href="#" aria-label={n} className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-plum text-deep transition-colors hover:bg-plum hover:text-ivory">
                      <Ic className="h-5 w-5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.05}>
              <div className="rounded-[2rem] border-2 border-plum bg-cream p-6">
                <h2 className="font-display text-xl font-extrabold text-deep">{c.quick.title}</h2>
                <p className="mt-1 text-aubergine">{c.quick.text}</p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="rounded-[2rem] border-2 border-plum bg-lemon p-6">
                <h2 className="font-display text-xl font-extrabold text-deep">{c.free.title}</h2>
                <p className="mt-1 text-aubergine">{c.free.text}</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <div className="mx-auto max-w-3xl">
          <SectionTitle align="center">{c.faqTitle}</SectionTitle>
          <div className="mt-10">
            <Accordion items={contactFaqs} idPrefix="contact-faq" />
          </div>
        </div>
      </Section>
    </>
  )
}
