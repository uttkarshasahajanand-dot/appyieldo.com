import { CheckCircle } from 'lucide-react'
import { DEMO_NOTE } from '../brand'
import { Star } from './Ui'

export default function DemoSuccess({ title = 'Your form looks good', onReset }) {
  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-plum p-8 text-center text-ivory md:p-12 on-dark" role="status">
      <Star className="absolute -right-4 -top-4 h-20 w-20 animate-spin-slow text-lemon" />
      <div className="relative mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-lemon text-aubergine">
        <CheckCircle className="h-8 w-8" aria-hidden="true" />
      </div>
      <h3 className="font-display text-3xl font-extrabold text-ivory">{title}</h3>
      <p className="mx-auto mt-4 max-w-md text-cream">{DEMO_NOTE}</p>
      <p className="mx-auto mt-2 max-w-md text-sm text-ivory/90">To reach us for real, use the email address listed on the Contact page.</p>
      {onReset && <button type="button" onClick={onReset} className="btn btn-lemon mt-7">Fill it in again</button>}
    </div>
  )
}
