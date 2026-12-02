import { useState } from 'react'
import { Plus } from 'lucide-react'

/** Accessible accordion: one open at a time. tone: 'light' (on cream/ivory) or 'dark' (on plum/aubergine). */
export default function Accordion({ items, idPrefix = 'faq', tone = 'light', defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen)
  const dark = tone === 'dark'
  return (
    <div className={`border-t ${dark ? 'border-cream/25' : 'border-line'}`}>
      {items.map((it, i) => {
        const isOpen = open === i
        return (
          <div key={it.q} className={`border-b ${dark ? 'border-cream/25' : 'border-line'}`}>
            <h3 className="font-display">
              <button
                type="button"
                id={`${idPrefix}-btn-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${idPrefix}-panel-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className={`group flex w-full items-center gap-4 py-5 text-left text-[1.15rem] font-bold leading-snug transition-colors md:text-[1.25rem] ${dark ? 'text-ivory' : 'text-deep'}`}
              >
                <span className="flex-1">{it.q}</span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                    isOpen
                      ? dark ? 'rotate-45 border-lemon bg-lemon text-aubergine' : 'rotate-45 border-plum bg-plum text-ivory'
                      : dark ? 'border-cream/60 text-cream group-hover:bg-cream group-hover:text-deep' : 'border-plum text-deep group-hover:bg-hover'
                  }`}
                >
                  <Plus className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div
              id={`${idPrefix}-panel-${i}`}
              role="region"
              aria-labelledby={`${idPrefix}-btn-${i}`}
              hidden={!isOpen}
              className={`max-w-[62ch] pb-6 pr-12 leading-relaxed animate-fade-up ${dark ? 'text-ivory/90' : 'text-body'}`}
            >
              {it.a}
            </div>
          </div>
        )
      })}
    </div>
  )
}
