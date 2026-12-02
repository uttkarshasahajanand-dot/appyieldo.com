import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Briefcase, Clock, Trophy, GraduationCap, Cloud, Rocket } from 'lucide-react'
import PageHero from '../components/PageHero'
import AnimatedSection from '../components/AnimatedSection'
import DemoSuccess from '../components/DemoSuccess'
import { Mark, SectionTitle } from '../components/Ui'
import { Section, Card, BulletList } from '../components/Blocks'
import { Field } from '../components/Field'
import { useForm, v } from '../hooks/useForm'
import usePageTitle from '../hooks/usePageTitle'
import { O } from '../content/original'
import { DEMO_NOTE } from '../brand'

const perkIcons = [Trophy, GraduationCap, Cloud, Rocket]

function QuickApply({ role, onCancel }) {
  const c = O.career
  const m = c.modalFields
  const form = useForm(
    { position: role, name: '', email: '', phone: '', message: '' },
    {
      name: v.required('Full name is required'),
      email: v.email,
      phone: v.phone(false),
      message: v.required('Message is required'),
    },
  )
  if (form.done) return <DemoSuccess title="Your application looks good" onReset={onCancel} />
  return (
    <form onSubmit={form.submit} noValidate className="space-y-5 rounded-[1.75rem] border-2 border-plum bg-cream/50 p-5 sm:p-7" aria-label={`${c.quick}: ${role}`}>
      <p className="font-display text-lg font-extrabold text-deep">Apply for {role}</p>
      <p className="text-sm text-body">{c.modalLead}</p>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field form={form} as="select" name="position" label={m.position} options={O.apply.positions} noBlank required />
        <Field form={form} name="name" label={m.name} placeholder={m.namePh} required autoComplete="name" />
        <Field form={form} name="email" label={m.email} placeholder={m.emailPh} type="email" required autoComplete="email" />
        <Field form={form} name="phone" label={m.phone} placeholder={m.phonePh} type="tel" required autoComplete="tel" />
      </div>
      <Field form={form} as="textarea" name="message" label={m.message} placeholder={m.messagePh} required rows={4} />
      <div className="flex flex-wrap gap-3">
        <button type="submit" className="btn btn-plum">{c.quick}</button>
        <button type="button" onClick={onCancel} className="btn btn-outline">{c.cancel}</button>
      </div>
      <p className="text-sm text-body">{DEMO_NOTE}</p>
    </form>
  )
}

export default function Career() {
  const c = O.career
  const [open, setOpen] = useState(null)
  usePageTitle('Career')
  return (
    <>
      <PageHero eyebrow="" deco="b" title={c.title}>
        <p>{c.lead}</p>
      </PageHero>

      <Section tone="ivory">
        <SectionTitle align="center" text={c.whyLead}>{c.whyTitle}</SectionTitle>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.benefits.map((p, i) => {
            const Icon = perkIcons[i]
            return (
              <AnimatedSection key={p.title} delay={i * 0.07} className="h-full">
                <Card className="text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose text-aubergine"><Icon className="h-7 w-7" aria-hidden="true" /></span>
                  <h3 className="mt-4 font-display text-xl font-extrabold text-deep">{p.title}</h3>
                  <p className="mt-2">{p.description}</p>
                </Card>
              </AnimatedSection>
            )
          })}
        </div>
      </Section>

      <Section tone="mist">
        <SectionTitle align="center" text={c.rolesLead}>{c.rolesTitle}</SectionTitle>
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {c.roles.map((r, i) => (
            <li key={r.title} className={open === r.title ? 'md:col-span-2' : ''}>
              <AnimatedSection delay={(i % 2) * 0.07} className="h-full">
                <div className="flex h-full flex-col rounded-[1.75rem] border-2 border-line bg-white p-6 shadow-soft">
                  <h3 className="font-display text-xl font-extrabold text-deep">{r.title}</h3>
                  <p className="font-display font-bold text-plum">{r.department}</p>
                  <ul className="mt-4 grid grid-cols-2 gap-3 text-sm font-semibold text-deep">
                    <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-plum" aria-hidden="true" />{r.location}</li>
                    <li className="flex items-center gap-2"><Briefcase className="h-4 w-4 text-plum" aria-hidden="true" />{r.type}</li>
                    <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-plum" aria-hidden="true" />{r.experience}</li>
                  </ul>
                  <p className="mt-4">{r.description}</p>
                  <h4 className="mt-5 font-display font-bold text-deep">{c.requirements}</h4>
                  <BulletList items={r.requirements} className="mt-3 flex-1" />
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <button type="button" onClick={() => setOpen(open === r.title ? null : r.title)} aria-expanded={open === r.title} className="btn btn-plum w-full">{c.quick}</button>
                    <Link to="/career/apply" state={{ role: r.title }} className="btn btn-outline w-full">{c.full}</Link>
                  </div>
                  {open === r.title && (
                    <div className="mt-6">
                      <QuickApply role={r.title} onCancel={() => setOpen(null)} />
                    </div>
                  )}
                </div>
              </AnimatedSection>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="ivory">
        <SectionTitle align="center" text={c.hiringLead}>{c.hiringTitle}</SectionTitle>
        <ol className="mt-12 grid gap-6 md:grid-cols-4">
          {c.hiring.map((s, i) => (
            <li key={s.step}>
              <AnimatedSection delay={i * 0.08} className="h-full">
                <div className={`h-full rounded-[1.75rem] border-2 border-plum p-6 text-center ${i % 2 ? 'bg-lemon' : 'bg-white'}`}>
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-plum font-display text-lg font-extrabold text-lemon">{s.step}</span>
                  <h3 className="mt-4 font-display text-xl font-extrabold text-deep">{s.title}</h3>
                  <p className="mt-2 text-body">{s.description}</p>
                </div>
              </AnimatedSection>
            </li>
          ))}
        </ol>
      </Section>
    </>
  )
}
