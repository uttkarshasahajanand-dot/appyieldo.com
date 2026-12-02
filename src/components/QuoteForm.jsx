import { Send } from 'lucide-react'
import { useForm, v } from '../hooks/useForm'
import { Field, ChipGroup } from './Field'
import DemoSuccess from './DemoSuccess'
import { DEMO_NOTE } from '../brand'

const clean = (s) => String(s || '').replace(/\s*\*\s*$/, '')

/**
 * Data-driven, frontend-only quote form.
 * fields: [{ name, label, placeholder, required, type, select, options, textarea, checks }]
 * Required fields, email and URL formats are validated in the browser. Nothing is sent anywhere.
 */
export default function QuoteForm({ fields, submit, note, formLabel, successTitle = 'Your quote request looks good' }) {
  const initial = {}
  const rules = {}
  fields.forEach((f) => {
    initial[f.name] = f.checks ? [] : ''
    const r = []
    if (f.required) r.push(f.checks ? (val) => (val.length ? '' : 'Select at least one option') : v.required(f.select ? 'Please choose an option' : 'This field is required'))
    if (f.type === 'email') r.push(v.email)
    if (f.type === 'url') r.push(v.url(true))
    if (f.textarea) r.push(v.max(2000))
    if (r.length) rules[f.name] = r.length === 1 ? r[0] : v.all(...r)
  })
  const form = useForm(initial, rules)
  if (form.done) return <DemoSuccess title={successTitle} onReset={form.reset} />

  const render = (f) =>
    f.checks ? (
      <ChipGroup key={f.name} legend={clean(f.label)} options={f.checks} value={form.values[f.name]} onChange={(val) => form.set(f.name, val)} />
    ) : (
      <Field
        key={f.name}
        form={form}
        name={f.name}
        label={clean(f.label)}
        placeholder={f.placeholder}
        type={f.type || 'text'}
        as={f.select ? 'select' : f.textarea ? 'textarea' : 'input'}
        options={f.options}
        selectLabel={f.select}
        required={f.required}
        rows={f.textarea ? 5 : undefined}
      />
    )

  // short fields sit in pairs; long ones (textarea, checks) take the full width
  const rows = []
  fields.forEach((f) => {
    const short = !f.textarea && !f.checks
    const last = rows[rows.length - 1]
    if (short && last && last.pair && last.items.length < 2) last.items.push(f)
    else rows.push({ pair: short, items: [f] })
  })

  return (
    <form onSubmit={form.submit} noValidate className="space-y-6 rounded-[2rem] border-2 border-line bg-white p-6 shadow-soft md:p-10" aria-label={formLabel}>
      {rows.map((r) =>
        r.pair ? (
          <div key={r.items[0].name} className="grid gap-6 md:grid-cols-2">{r.items.map(render)}</div>
        ) : (
          render(r.items[0])
        ),
      )}
      <div>
        <button type="submit" className="btn btn-plum w-full sm:w-auto"><Send className="h-5 w-5" aria-hidden="true" /> {submit}</button>
        <p className="mt-4 text-sm text-body">{note}</p>
        <p className="mt-1 text-sm text-body">{DEMO_NOTE}</p>
      </div>
    </form>
  )
}
