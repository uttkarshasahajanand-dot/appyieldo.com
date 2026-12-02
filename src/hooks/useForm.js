import { useState } from 'react'

export const v = {
  required: (msg = 'This field is required') => (val) => (String(val ?? '').trim() ? '' : msg),
  email: (val) => {
    if (!String(val).trim()) return 'Please enter your email address'
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim()) ? '' : 'Enter a valid email, like name@example.com'
  },
  phone: (optional = false) => (val) => {
    const s = String(val || '').trim()
    if (!s) return optional ? '' : 'Please enter a phone number'
    const digits = s.replace(/\D/g, '')
    return /^[+()\d\s.-]+$/.test(s) && digits.length >= 7 && digits.length <= 15 ? '' : 'Enter a valid phone number (7 to 15 digits)'
  },
  url: (optional = true) => (val) => {
    const s = String(val || '').trim()
    if (!s) return optional ? '' : 'Please enter a link'
    return /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(s) ? '' : 'Enter a valid website or store link, like example.com/app'
  },
  min: (n, msg) => (val) => (String(val || '').trim().length >= n ? '' : msg || `Please write at least ${n} characters`),
  max: (n) => (val) => (String(val || '').length <= n ? '' : `Please keep this under ${n} characters`),
  all: (...fns) => (val, all) => {
    for (const f of fns) {
      const m = f(val, all)
      if (m) return m
    }
    return ''
  },
}

/** rules: { field: (value, all) => errorString } */
export function useForm(initial, rules) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  const runRule = (name, val, all) => (rules[name] ? rules[name](val, all) : '')
  const set = (name, val) => {
    setValues((s) => ({ ...s, [name]: val }))
    if (errors[name]) setErrors((e) => ({ ...e, [name]: runRule(name, val, { ...values, [name]: val }) }))
  }
  const blur = (name) => setErrors((e) => ({ ...e, [name]: runRule(name, values[name], values) }))
  const submit = (e) => {
    e.preventDefault()
    const next = {}
    Object.keys(rules).forEach((n) => {
      const msg = runRule(n, values[n], values)
      if (msg) next[n] = msg
    })
    setErrors(next)
    if (Object.keys(next).length === 0) setDone(true)
    else setTimeout(() => document.querySelector('[aria-invalid="true"]')?.focus(), 0)
  }
  const reset = () => { setValues(initial); setErrors({}); setDone(false) }
  return { values, errors, set, blur, submit, done, reset }
}
