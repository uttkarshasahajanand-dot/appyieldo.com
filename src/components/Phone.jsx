import { useLayoutEffect, useRef, useState } from 'react'
import { Search, Download, Bell, Coins, Users, Check, TrendingUp, Heart, Smartphone } from 'lucide-react'
import { Star } from './Ui'

/** Phone frame. All screens inside are abstract, illustrative UI (no real figures). */
export function Phone({ children, className = '', style }) {
  return (
    <div className={`relative h-[440px] w-[220px] rounded-[2.4rem] bg-aubergine p-[7px] shadow-lift ${className}`} style={style} aria-hidden="true">
      <div className="absolute left-1/2 top-[13px] z-20 h-[7px] w-[54px] -translate-x-1/2 rounded-full bg-aubergine" />
      <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-ivory">{children}</div>
    </div>
  )
}

const Bar = ({ w = '60%', c = 'bg-plum/20', h = 'h-2' }) => <div className={`${h} rounded-full ${c}`} style={{ width: w }} />

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-5 pb-1 pt-3.5" aria-hidden="true">
      <div className="h-1.5 w-8 rounded-full bg-plum/40" />
      <div className="flex gap-1"><span className="h-1.5 w-1.5 rounded-full bg-plum/40" /><span className="h-1.5 w-1.5 rounded-full bg-plum/40" /><span className="h-1.5 w-3 rounded-full bg-plum/40" /></div>
    </div>
  )
}

/* ---------------- screens ---------------- */
export function ScreenGrowth() {
  return (
    <div className="h-full bg-ivory">
      <StatusBar />
      <div className="px-4 pt-3">
        <div className="mb-3 flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-full bg-rose" />
          <div className="space-y-1.5"><Bar w="74px" c="bg-plum/60" /><Bar w="46px" /></div>
        </div>
        <div className="rounded-2xl bg-plum p-3">
          <div className="mb-2 flex items-center justify-between">
            <Bar w="54px" c="bg-cream/60" />
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-lemon text-aubergine"><TrendingUp className="h-3.5 w-3.5" /></span>
          </div>
          <svg viewBox="0 0 170 80" className="h-auto w-full">
            <path d="M0 66C20 62 30 52 50 54S80 40 100 34 140 20 170 6V80H0z" fill="#B9A7FF" fillOpacity=".22" />
            <path d="M0 66C20 62 30 52 50 54S80 40 100 34 140 20 170 6" fill="none" stroke="#B9A7FF" strokeWidth="4" strokeLinecap="round" />
            <circle cx="166" cy="7" r="5" fill="#E6DEFF" />
          </svg>
        </div>
        <div className="mt-3 rounded-2xl border-2 border-line bg-white p-3">
          <div className="mb-2 flex items-center justify-between">
            <Bar w="48px" c="bg-plum/40" />
            <span className="rounded-full bg-lemon px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-aubergine">Sample</span>
          </div>
          <div className="flex h-14 items-end gap-1.5">
            {[28, 40, 34, 52, 46, 70, 86].map((h, i) => (
              <div key={i} className={`flex-1 rounded-t-md ${i > 4 ? 'bg-plum' : 'bg-rose'}`} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2.5 rounded-2xl bg-cream p-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-plum text-lemon"><Bell className="h-4 w-4" /></span>
          <div className="flex-1 space-y-1.5"><Bar w="80%" c="bg-plum/50" /><Bar w="55%" /></div>
        </div>
      </div>
    </div>
  )
}

export function ScreenAcquire() {
  const rows = [
    { c: 'bg-rose', hi: true },
    { c: 'bg-lemon' },
    { c: 'bg-plum' },
  ]
  return (
    <div className="h-full bg-cream">
      <StatusBar />
      <div className="px-4 pt-3">
        <div className="mb-4 flex items-center gap-2 rounded-full border-2 border-line bg-white px-3 py-2">
          <Search className="h-4 w-4 text-deep" />
          <Bar w="90px" c="bg-plum/30" />
        </div>
        <div className="space-y-3">
          {rows.map((r, i) => (
            <div key={i} className={`rounded-2xl bg-white p-2.5 ${r.hi ? 'ring-2 ring-plum' : ''}`}>
              <div className="flex items-center gap-2.5">
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${r.c}`}>
                  <Smartphone className={`h-5 w-5 ${r.c === 'bg-plum' ? 'text-lemon' : 'text-deep'}`} />
                </div>
                <div className="flex-1 space-y-1.5">
                  <Bar w="70%" c="bg-plum/60" />
                  <div className="flex gap-0.5 text-lemon">
                    {[0, 1, 2, 3, 4].map((s) => <Star key={s} className="h-2.5 w-2.5 text-deep/70" />)}
                  </div>
                </div>
                <span className="flex h-7 w-12 items-center justify-center rounded-full bg-plum text-ivory"><Download className="h-3.5 w-3.5" /></span>
              </div>
              {r.hi && (
                <div className="mt-2.5 flex gap-1.5">
                  {[0, 1, 2].map((s) => <div key={s} className="h-16 flex-1 rounded-lg bg-cream" />)}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function ScreenActivate() {
  return (
    <div className="h-full bg-ivory">
      <StatusBar />
      <div className="px-5 pt-4 text-center">
        <div className="mb-4 flex justify-center gap-1.5">
          {[0, 1, 2, 3].map((i) => <span key={i} className={`h-1.5 rounded-full ${i === 1 ? 'w-6 bg-plum' : 'w-1.5 bg-plum/25'}`} />)}
        </div>
        <div className="relative mx-auto mb-4 h-28 w-24 rounded-t-full bg-rose">
          <Star className="absolute left-1/2 top-9 h-10 w-10 -translate-x-1/2 text-lemon" />
        </div>
        <div className="mx-auto space-y-2"><Bar w="70%" c="bg-plum/70 mx-auto" h="h-2.5" /><Bar w="85%" c="bg-plum/20 mx-auto" /><Bar w="50%" c="bg-plum/20 mx-auto" /></div>
        <div className="mt-5 space-y-2.5 text-left">
          {[true, true, false].map((done, i) => (
            <div key={i} className="flex items-center gap-2.5 rounded-xl bg-white p-2.5">
              <span className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${done ? 'border-plum bg-plum text-lemon' : 'border-line'}`}>{done && <Check className="h-3.5 w-3.5" strokeWidth={3} />}</span>
              <Bar w={i === 2 ? '55%' : '70%'} c="bg-plum/30" />
            </div>
          ))}
        </div>
        <div className="mt-5 flex h-10 items-center justify-center rounded-full bg-plum"><Bar w="60px" c="bg-cream/70" /></div>
      </div>
    </div>
  )
}

export function ScreenMonetise() {
  const segs = [
    { d: 'M60 10 A50 50 0 0 1 110 60', c: '#6554C0' },
    { d: 'M110 60 A50 50 0 0 1 40 104', c: '#B9A7FF' },
    { d: 'M40 104 A50 50 0 0 1 60 10', c: '#E6DEFF' },
  ]
  return (
    <div className="h-full bg-cream">
      <StatusBar />
      <div className="px-4 pt-3">
        <div className="mb-3 flex items-center justify-between"><div className="space-y-1.5"><Bar w="70px" c="bg-plum/60" /><Bar w="44px" /></div><span className="rounded-full bg-lemon px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-aubergine">Sample</span></div>
        <div className="rounded-2xl bg-white p-3">
          <div className="relative mx-auto h-[110px] w-[110px]">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-12">
              {segs.map((s) => <path key={s.c} d={s.d} fill="none" stroke={s.c} strokeWidth="16" strokeLinecap="butt" />)}
            </svg>
            <span className="absolute inset-0 flex items-center justify-center"><Coins className="h-7 w-7 text-deep" /></span>
          </div>
        </div>
        <div className="mt-3 space-y-2">
          {[['bg-plum', 'Ads'], ['bg-rose', 'Subs'], ['bg-lemon', 'Offers']].map(([c, l], i) => (
            <div key={l} className="flex items-center gap-2.5 rounded-xl bg-white p-2.5">
              <span className={`h-3.5 w-3.5 rounded-full ${c}`} />
              <Bar w={`${70 - i * 14}%`} c="bg-plum/30" />
              <span className="ml-auto h-4 w-8 rounded-full bg-plum/15" />
            </div>
          ))}
        </div>
        <div className="mt-3 flex h-10 items-center justify-center gap-2 rounded-full bg-plum text-lemon"><Users className="h-4 w-4" /><Bar w="50px" c="bg-cream/70" /></div>
      </div>
    </div>
  )
}

export function ScreenRetain() {
  const grid = [1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]
  return (
    <div className="h-full bg-ivory">
      <StatusBar />
      <div className="px-4 pt-3">
        <div className="mb-3 flex items-center gap-2"><Heart className="h-5 w-5 text-deep" /><Bar w="80px" c="bg-plum/50" /></div>
        <div className="rounded-2xl bg-white p-3">
          <div className="grid grid-cols-7 gap-1.5">
            {grid.map((on, i) => <span key={i} className={`aspect-square rounded-full ${on ? (i % 5 === 0 ? 'bg-plum' : 'bg-rose') : 'border-2 border-line'}`} />)}
          </div>
        </div>
        <div className="mt-3 space-y-2.5">
          {[true, false].map((hi, i) => (
            <div key={i} className={`flex items-center gap-2.5 rounded-2xl p-2.5 ${hi ? 'bg-plum' : 'bg-cream'}`}>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${hi ? 'bg-lemon text-aubergine' : 'bg-rose text-aubergine'}`}><Bell className="h-4 w-4" /></span>
              <div className="flex-1 space-y-1.5"><Bar w="82%" c={hi ? 'bg-cream/70' : 'bg-plum/50'} /><Bar w="55%" c={hi ? 'bg-cream/35' : 'bg-plum/20'} /></div>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-2xl rounded-bl-md bg-rose p-3"><div className="space-y-1.5"><Bar w="88%" c="bg-plum/60" /><Bar w="60%" c="bg-plum/40" /></div></div>
      </div>
    </div>
  )
}

export const screens = { acquire: ScreenAcquire, activate: ScreenActivate, monetise: ScreenMonetise, retain: ScreenRetain, growth: ScreenGrowth }

/** Scales a fixed-size composition (w x h) to its container; crops evenly if the container is narrower than minScale allows. */
export function Scaled({ w, h, minScale = 0.7, maxScale = 1.12, children, className = '' }) {
  const ref = useRef(null)
  const [cw, setCw] = useState(w)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return undefined
    setCw(el.clientWidth || w)
    const ro = new ResizeObserver(([e]) => setCw(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [w])
  const scale = Math.min(maxScale, Math.max(minScale, cw / w))
  const left = (cw - w * scale) / 2
  return (
    <div ref={ref} className={`relative w-full overflow-hidden ${className}`} style={{ height: h * scale }}>
      <div style={{ width: w, height: h, transform: `scale(${scale})`, transformOrigin: 'top left', position: 'absolute', left, top: 0 }}>{children}</div>
    </div>
  )
}
