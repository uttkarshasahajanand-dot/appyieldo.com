import { useRef, useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { Upload, Briefcase, CheckCircle } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import PageHero from '../components/PageHero'
import DemoSuccess from '../components/DemoSuccess'
import { Section } from '../components/Blocks'
import { Field } from '../components/Field'
import { useForm, v } from '../hooks/useForm'
import usePageTitle from '../hooks/usePageTitle'
import { O } from '../content/original'
import { DEMO_NOTE } from '../brand'

const MAX_FILE_SIZE_MB = 5
const num = (msg) => (val) => (Number.isNaN(Number(val)) ? msg : '')

export default function CareerApply() {
  const a = O.apply
  const f = a.fields
  usePageTitle('Apply')
  const { state } = useLocation()
  const [file, setFile] = useState(null)
  const [fileErr, setFileErr] = useState('')
  const inputRef = useRef(null)
  const form = useForm(
    { position: state?.role || '', resume: '', experience: '', name: '', email: '', phone: '', working: f.no, company: '', current: '', expected: '', notice: '', cover: '' },
    {
      position: v.required('Please select a position'),
      experience: v.all(v.required('Total experience is required'), num('Enter a valid number')),
      name: v.required('Full name is required'),
      email: v.email,
      phone: v.phone(false),
      company: (val, all) => (all.working === f.yes && !String(val).trim() ? 'Company name is required' : ''),
      resume: v.required('Resume is required'),
      current: v.all(v.required('Current salary is required'), num('Enter a valid amount')),
      expected: v.all(v.required('Expected salary is required'), num('Enter a valid amount')),
    },
  )

  const pick = (fl) => {
    if (!fl) return
    const okType = /\.(pdf|docx?)$/i.test(fl.name)
    if (!okType) { setFile(null); form.set('resume', ''); setFileErr('Please choose a PDF, DOC or DOCX file'); return }
    if (fl.size > MAX_FILE_SIZE_MB * 1024 * 1024) { setFile(null); form.set('resume', ''); setFileErr(`File must be ${MAX_FILE_SIZE_MB}MB or smaller`); return }
    setFile(fl); form.set('resume', fl.name); setFileErr('')
  }
  const reset = () => { form.reset(); setFile(null); setFileErr('') }
  const resumeErr = fileErr || form.errors.resume

  return (
    <>
      <PageHero eyebrow="" deco="c" title={a.title}>
        <p>{a.lead}</p>
      </PageHero>
      <Section tone="ivory">
        <div className="mx-auto max-w-4xl">
          <AnimatedSection>
            {form.done ? (
              <DemoSuccess title="Your application looks good" onReset={reset} />
            ) : (
              <form onSubmit={form.submit} noValidate className="space-y-6 rounded-[2.5rem] border-2 border-line bg-white p-6 shadow-soft md:p-10" aria-label={a.title}>
                <div className="grid gap-6 md:grid-cols-2">
                  <Field label={f.position} name="position" as="select" form={form} required options={a.positions} selectLabel={f.selectPosition} />
                  <Field label={f.experience} name="experience" type="number" min="0" step="0.1" form={form} required placeholder={f.experiencePh} />
                </div>
                <div className="grid gap-6 md:grid-cols-2">
                  <Field label={f.name} name="name" form={form} required autoComplete="name" placeholder={f.namePh} />
                  <Field label={f.email} name="email" type="email" form={form} required autoComplete="email" placeholder={f.emailPh} />
                </div>
                <div className="grid gap-6 md:grid-cols-2">
                  <Field label={f.phone} name="phone" type="tel" form={form} required autoComplete="tel" placeholder={f.phonePh} />
                  <Field label={f.working} name="working" as="select" form={form} required noBlank options={[f.no, f.yes]} />
                </div>
                {form.values.working === f.yes ? (
                  <Field label={f.company} name="company" form={form} required placeholder={f.companyPh} />
                ) : null}
                <div className="grid gap-6 md:grid-cols-3">
                  <Field label={f.current} name="current" type="number" min="0" step="0.01" form={form} required placeholder={f.currentPh} />
                  <Field label={f.expected} name="expected" type="number" min="0" step="0.01" form={form} required placeholder={f.expectedPh} />
                  <Field label={f.notice} name="notice" form={form} placeholder={f.noticePh} />
                </div>

                <div>
                  <p className="mb-2 font-display text-[0.95rem] font-bold text-deep">{f.resume} <span aria-hidden="true">*</span></p>
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => { e.preventDefault(); pick(e.dataTransfer.files?.[0]) }}
                    className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-dashed bg-mist p-4 ${resumeErr ? 'border-plum' : 'border-plum/50'}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-rose text-aubergine"><Upload className="h-5 w-5" aria-hidden="true" /></span>
                      <div className="text-sm">
                        {file ? <span className="font-semibold text-deep">{file.name}</span> : <span className="font-semibold text-deep">{f.drop}</span>}
                        <p className="text-xs text-body">{f.accepted}</p>
                      </div>
                    </div>
                    <button type="button" onClick={() => inputRef.current?.click()} className="btn btn-plum !px-5 !py-2.5 !text-sm">{f.browse}</button>
                    <input ref={inputRef} type="file" accept=".pdf,.doc,.docx" onChange={(e) => pick(e.target.files?.[0])} className="sr-only" aria-label={f.resume} tabIndex={-1} />
                  </div>
                  {resumeErr && <p className="mt-2 rounded-xl bg-cream px-3 py-2 text-sm font-semibold text-deep" role="alert">{resumeErr}</p>}
                </div>

                <Field label={f.cover} name="cover" as="textarea" rows={4} form={form} placeholder={f.coverPh} />

                <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                  <Link to="/career/career-openings" className="btn btn-outline">{a.cancel}</Link>
                  <button type="submit" className="btn btn-plum">Submit Application</button>
                </div>
                <p className="text-sm text-body">{DEMO_NOTE}</p>
                <p className="flex items-center gap-2 text-sm text-body"><Briefcase className="h-4 w-4 shrink-0" aria-hidden="true" />{a.privacy}</p>
                <p className="flex items-center gap-2 text-sm font-semibold text-deep"><CheckCircle className="h-4 w-4 shrink-0" aria-hidden="true" />{a.tip}</p>
              </form>
            )}
          </AnimatedSection>
        </div>
      </Section>
    </>
  )
}
