import { AlertCircle, Check } from 'lucide-react'

export const inputCls =
  'w-full rounded-2xl border-2 border-line bg-white px-4 py-3 text-aubergine placeholder:text-body/60 transition-colors hover:border-plum/50 focus:border-plum focus:outline-none focus:ring-4 focus:ring-rose/40 aria-[invalid=true]:border-plum aria-[invalid=true]:bg-cream/60 aria-[invalid=true]:ring-4 aria-[invalid=true]:ring-plum/10'

export function Field({ label, name, form, as = 'input', type = 'text', options, required, hint, rows = 5, placeholder, autoComplete, selectLabel, noBlank, min, step }) {
  const err = form.errors[name]
  const id = `f-${name}`
  const describedBy = [err ? `${id}-err` : null, hint ? `${id}-hint` : null].filter(Boolean).join(' ') || undefined
  const common = {
    id, name, value: form.values[name], placeholder, autoComplete,
    onChange: (e) => form.set(name, e.target.value),
    onBlur: () => form.blur(name),
    'aria-invalid': err ? 'true' : 'false',
    'aria-describedby': describedBy,
    'aria-required': required ? 'true' : undefined,
    className: inputCls,
  }
  let control
  if (as === 'textarea') control = <textarea rows={rows} {...common} />
  else if (as === 'select') control = (
    <select {...common}>
      {!noBlank && <option value="">{selectLabel || 'Choose one'}</option>}
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  )
  else control = <input type={type} min={min} step={step} {...common} />
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-display text-[0.95rem] font-bold text-deep">
        {label}{required ? <span aria-hidden="true"> *</span> : <span className="text-xs font-medium text-body"> (optional)</span>}
      </label>
      {control}
      {hint && <p id={`${id}-hint`} className="mt-1.5 text-[0.82rem] text-body">{hint}</p>}
      {err && (
        <p id={`${id}-err`} className="mt-2 flex items-start gap-2 rounded-xl bg-cream px-3 py-2 text-sm font-semibold text-deep" role="alert">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> <span>{err}</span>
        </p>
      )}
    </div>
  )
}

export function ChipGroup({ legend, options, value, onChange }) {
  const toggle = (o) => onChange(value.includes(o) ? value.filter((x) => x !== o) : [...value, o])
  return (
    <fieldset>
      <legend className="mb-3 font-display text-[0.95rem] font-bold text-deep">{legend} <span className="text-xs font-medium text-body">(optional)</span></legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((o) => {
          const on = value.includes(o)
          return (
            <label
              key={o}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-semibold transition-colors focus-within:ring-4 focus-within:ring-rose/50 ${
                on ? 'border-rose bg-rose text-aubergine' : 'border-line bg-white text-deep hover:border-plum'
              }`}
            >
              <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(o)} />
              {on && <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />}
              {o}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

/** Numbered form step wrapper used by the stepped layouts. */
export function FormStep({ n, title, children }) {
  return (
    <section className="grid gap-5 sm:grid-cols-[3.5rem_1fr]" aria-labelledby={`step-${n}`}>
      <div className="flex items-start gap-3 sm:block">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-plum font-display text-lg font-extrabold text-lemon" aria-hidden="true">{n}</span>
      </div>
      <div className="space-y-5">
        <h3 id={`step-${n}`} className="mb-1 font-display text-xl font-extrabold text-deep">{title}</h3>
        {children}
      </div>
    </section>
  )
}
