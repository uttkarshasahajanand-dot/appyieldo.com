import { useState, useRef, useEffect, useLayoutEffect, useCallback } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown, ArrowRight, Mail, ArrowUpRight } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from '../components/Logo'
import { Star } from '../components/Ui'
import { services } from '../content/services'
import { brand } from '../brand'
import { O } from '../content/original'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/service', mega: true },
  { name: 'Career', href: '/career/career-openings' },
  { name: 'Contact', href: '/contact' },
]

const isActive = (item, path) =>
  item.href === '/' ? path === '/' : item.name === 'Career' ? path.startsWith('/career') : path.startsWith(item.href)

/** Animated arrow CTA: outlined pill, arrow chip slides and fills on hover. */
function QuoteCta({ className = '', onClick }) {
  return (
    <Link
      to="/quote"
      onClick={onClick}
      className={`group inline-flex items-center gap-3 rounded-full border-2 border-plum bg-transparent py-1.5 pl-6 pr-1.5 font-display text-[0.95rem] font-bold text-deep transition-colors duration-300 hover:bg-plum hover:text-ivory ${className}`}
    >
      Get Quote
      <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-lemon text-aubergine transition-transform duration-300 group-hover:rotate-[-35deg]">
        <ArrowRight className="h-4 w-4 animate-nudge group-hover:animate-none" aria-hidden="true" />
      </span>
    </Link>
  )
}

export default function Header() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [svcOpen, setSvcOpen] = useState(false)
  const closeTimer = useRef(null)
  const itemRefs = useRef({})
  const capsuleRef = useRef(null)
  const [hover, setHover] = useState(null)
  const [activeRect, setActiveRect] = useState(null)
  const menuBtnRef = useRef(null)
  const overlayRef = useRef(null)
  const svcBtnRef = useRef(null)
  const lastY = useRef(0)

  /* sticky behaviour: condense after scroll, hide on scroll down, reveal on scroll up */
  useEffect(() => {
    lastY.current = window.scrollY
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        setScrolled(y > 24)
        const dy = y - lastY.current
        if (y < 140) setHidden(false)
        else if (dy > 6) setHidden(true)
        else if (dy < -6) setHidden(false)
        lastY.current = y
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* close everything on route change */
  useEffect(() => {
    setMenuOpen(false)
    setSvcOpen(false)
    setHidden(false)
  }, [pathname])

  /* sliding highlight geometry */
  const measure = useCallback(() => {
    const cap = capsuleRef.current
    if (!cap) return
    const rectOf = (name) => {
      const el = itemRefs.current[name]
      if (!el) return null
      return { left: el.offsetLeft, width: el.offsetWidth }
    }
    const act = navigation.find((n) => isActive(n, pathname))
    setActiveRect(act ? rectOf(act.name) : null)
  }, [pathname])
  useLayoutEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    if (document.fonts?.ready) document.fonts.ready.then(measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure])

  const showHover = (name) => {
    const el = itemRefs.current[name]
    if (el) setHover({ left: el.offsetLeft, width: el.offsetWidth })
  }

  const openSvc = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setSvcOpen(true)
  }
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setSvcOpen(false), 160)
  }
  const onSvcKey = (e) => {
    if (e.key === 'Escape' && svcOpen) {
      setSvcOpen(false)
      svcBtnRef.current?.focus()
    }
  }

  /* mobile overlay: scroll lock, Escape, focus trap, focus restore */
  useEffect(() => {
    if (!menuOpen) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const root = overlayRef.current
    const focusables = () => root.querySelectorAll('a[href], button:not([disabled])')
    focusables()[0]?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        return
      }
      if (e.key !== 'Tab') return
      const f = focusables()
      if (!f.length) return
      const first = f[0]
      const last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    const btn = menuBtnRef.current
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
      btn?.focus({ preventScroll: true })
    }
  }, [menuOpen])

  const visible = !hidden || menuOpen || svcOpen

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out ${visible ? 'translate-y-0' : '-translate-y-full'}`}
      >
        <div
          className={`transition-all duration-300 ${
            scrolled ? 'border-b border-line bg-ivory/85 shadow-[0_10px_30px_-20px_rgba(101,84,192,0.5)] backdrop-blur-xl' : 'border-b border-transparent bg-transparent'
          }`}
        >
          <div className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 transition-all duration-300 md:px-8 ${scrolled ? 'h-[68px]' : 'h-[92px]'}`}>
            <Link to="/" aria-label="AppYieldo home" className="shrink-0">
              <Logo size={scrolled ? 36 : 42} className="transition-all" />
            </Link>

            {/* centre capsule */}
            <nav aria-label="Main" className="hidden lg:block">
              <div
                className="relative"
                onMouseLeave={() => { scheduleClose() }}
                onKeyDown={onSvcKey}
              >
                <ul
                  ref={capsuleRef}
                  className={`relative flex items-center gap-1 rounded-full border-2 border-plum p-1 transition-colors duration-300 ${scrolled ? 'bg-ivory' : 'bg-ivory/70 backdrop-blur-sm'}`}
                  onMouseLeave={() => setHover(null)}
                >
                  {activeRect && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-1 rounded-full bg-plum transition-all duration-500 ease-[cubic-bezier(.65,0,.2,1)]"
                      style={{ left: activeRect.left, width: activeRect.width }}
                    />
                  )}
                  {hover && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-1 rounded-full bg-rose/60 transition-all duration-300 ease-out"
                      style={{ left: hover.left, width: hover.width }}
                    />
                  )}
                  {navigation.map((item) => {
                    const active = isActive(item, pathname)
                    const base = `relative z-10 flex items-center gap-1.5 rounded-full px-5 py-2.5 font-display text-[0.95rem] font-bold transition-colors duration-300 ${active ? 'text-ivory' : 'text-deep'}`
                    return (
                      <li
                        key={item.name}
                        ref={(el) => { itemRefs.current[item.name] = el }}
                        onMouseEnter={() => { showHover(item.name); if (item.mega) openSvc(); else scheduleClose() }}
                        className="relative"
                      >
                        {item.mega ? (
                          <div className="flex items-center">
                            <NavLink to={item.href} end={false} className={`${base} pr-2`} aria-current={active ? 'page' : undefined}>
                              {item.name}
                            </NavLink>
                            <button
                              ref={svcBtnRef}
                              type="button"
                              aria-haspopup="true"
                              aria-expanded={svcOpen}
                              aria-controls="services-panel"
                              aria-label="Show services menu"
                              onClick={() => (svcOpen ? setSvcOpen(false) : openSvc())}
                              className={`relative z-10 -ml-1 mr-2 flex h-7 w-7 items-center justify-center rounded-full transition-colors ${active ? 'text-ivory' : 'text-deep'}`}
                            >
                              <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${svcOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                            </button>
                          </div>
                        ) : (
                          <NavLink to={item.href} end={item.href === '/'} className={base} aria-current={active ? 'page' : undefined}>
                            {item.name}
                          </NavLink>
                        )}
                      </li>
                    )
                  })}
                </ul>

                {/* mega panel */}
                <div
                  id="services-panel"
                  className={`absolute left-1/2 top-full z-40 w-[min(760px,92vw)] -translate-x-1/2 pt-4 transition-all duration-300 ${
                    svcOpen ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
                  }`}
                  onMouseEnter={openSvc}
                  onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget) && !svcBtnRef.current?.contains(e.relatedTarget)) setSvcOpen(false) }}
                  aria-hidden={!svcOpen}
                >
                  <div className="overflow-hidden rounded-[1.75rem] border-2 border-plum bg-ivory shadow-lift">
                    <ul className="grid grid-cols-2 gap-2 p-3">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link
                            to={s.path}
                            tabIndex={svcOpen ? 0 : -1}
                            className="group flex h-full items-start gap-4 rounded-2xl p-4 transition-colors duration-300 hover:bg-cream"
                          >
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose text-aubergine transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-lemon">
                              <s.icon className="h-6 w-6" aria-hidden="true" />
                            </span>
                            <span className="block">
                              <span className="flex items-center gap-1.5 font-display text-[1.02rem] font-bold text-deep">
                                {s.title}
                                <ArrowUpRight className="h-4 w-4 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
                              </span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between gap-4 bg-plum px-6 py-3.5 text-ivory on-dark">
                      <Link to="/service" tabIndex={svcOpen ? 0 : -1} className="inline-flex items-center gap-2 font-display text-sm font-bold hover:underline">
                        See all services <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </nav>

            <div className="hidden lg:block"><QuoteCta /></div>

            {/* mobile trigger */}
            <button
              ref={menuBtnRef}
              type="button"
              className="inline-flex items-center gap-2 rounded-full border-2 border-plum px-4 py-2 font-display text-sm font-bold text-deep lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              Menu <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            ref={overlayRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="on-dark fixed inset-0 z-[70] overflow-y-auto bg-plum text-ivory lg:hidden"
            initial={{ clipPath: 'circle(0% at 90% 4%)' }}
            animate={{ clipPath: 'circle(150% at 90% 4%)' }}
            exit={{ clipPath: 'circle(0% at 90% 4%)' }}
            transition={{ duration: 0.55, ease: [0.65, 0, 0.2, 1] }}
          >
            <div className="pointer-events-none absolute -right-24 top-40 h-72 w-72 rounded-full bg-aubergine/60" aria-hidden="true" />
            <Star className="pointer-events-none absolute right-8 top-[46%] h-14 w-14 animate-spin-slow text-lemon/90" />
            <div className="relative mx-auto flex min-h-full max-w-xl flex-col px-6 pb-10 pt-5">
              <div className="flex items-center justify-between">
                <Link to="/" aria-label="AppYieldo home" onClick={() => setMenuOpen(false)}><Logo variant="light" size={30} /></Link>
                <button type="button" onClick={() => setMenuOpen(false)} className="inline-flex items-center gap-2 rounded-full border-2 border-ivory/70 px-4 py-2 font-display text-sm font-bold text-ivory" aria-label="Close menu">
                  Close <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-10">
                <ol className="space-y-1">
                  {navigation.map((item, i) => {
                    const active = isActive(item, pathname)
                    return (
                      <motion.li
                        key={item.name}
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + i * 0.06, duration: 0.45 }}
                      >
                        <Link
                          to={item.href}
                          aria-current={active ? 'page' : undefined}
                          onClick={() => setMenuOpen(false)}
                          className="group flex items-baseline gap-4 border-b border-ivory/20 py-3.5"
                        >
                          <span className="w-8 font-display text-sm font-bold text-lemon">{String(i + 1).padStart(2, '0')}</span>
                          <span className={`font-display text-[2.6rem] font-extrabold leading-none tracking-tight transition-colors ${active ? 'text-lemon' : 'text-ivory group-hover:text-rose'}`}>{item.name}</span>
                        </Link>
                      </motion.li>
                    )
                  })}
                </ol>
              </nav>

              <div className="mt-8">
                <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-lemon">Services</p>
                <ul className="mt-3 grid grid-cols-2 gap-2.5">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link to={s.path} onClick={() => setMenuOpen(false)} className="flex h-full items-center gap-2.5 rounded-2xl border border-ivory/25 bg-aubergine/40 px-3.5 py-3 text-sm font-semibold text-ivory hover:bg-aubergine">
                        <s.icon className="h-5 w-5 shrink-0 text-rose" aria-hidden="true" /> {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-10">
                <Link to="/quote" onClick={() => setMenuOpen(false)} className="btn btn-lemon w-full">
                  Get Quote <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
                <p className="mt-6 flex items-center gap-2 text-sm text-cream">
                  <Mail className="h-4 w-4 text-rose" aria-hidden="true" />
                  <a href={`mailto:${brand.email}`} className="font-semibold underline-offset-4 hover:underline">{brand.email}</a>
                </p>
                <p className="mt-1.5 text-sm text-ivory/90">{O.footer.hours[0]}<br />{O.footer.hours[1]}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
