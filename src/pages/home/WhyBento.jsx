import AnimatedSection from '../../components/AnimatedSection'
import { SectionTitle, Star, Squiggle } from '../../components/Ui'
import { why } from '../../content/site'
import { whyHome } from '../../content/home'

/** tiles in DOM order; spans are lg only */
const layout = [
  { idx: 2, cls: 'lg:col-span-2 lg:row-span-2 bg-plum text-ivory on-dark', big: true, sub: 'text-ivory/90', icon: 'bg-lemon text-aubergine', head: 'text-ivory' },
  { idx: 0, cls: 'bg-rose text-aubergine', sub: 'text-aubergine', icon: 'bg-ivory text-deep', head: 'text-aubergine' },
  { idx: 4, cls: 'lg:row-span-2 bg-white border-2 border-plum', sub: 'text-body', icon: 'bg-rose text-aubergine', head: 'text-deep', tall: true },
  { idx: 5, cls: 'bg-aubergine text-ivory on-dark', sub: 'text-ivory/90', icon: 'bg-lemon text-aubergine', head: 'text-ivory' },
  { idx: 1, cls: 'bg-ivory border-2 border-line', sub: 'text-body', icon: 'bg-lemon text-aubergine', head: 'text-deep' },
  { idx: 3, cls: 'lg:col-span-2 bg-lemon text-aubergine', sub: 'text-aubergine', icon: 'bg-plum text-lemon', head: 'text-aubergine', wide: true },
]

export default function WhyBento() {
  return (
    <section className="bg-mist py-20 md:py-28" aria-labelledby="why-title">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle eyebrow={whyHome.eyebrow} text={whyHome.text}>
          <span id="why-title">{whyHome.heading}</span>
        </SectionTitle>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:auto-rows-[minmax(200px,auto)] lg:grid-cols-4">
          {layout.map((t, n) => {
            const item = why[t.idx]
            const Icon = item.icon
            return (
              <AnimatedSection key={item.title} delay={n * 0.06} className={`${t.cls} group relative overflow-hidden rounded-[2rem] p-7 transition-transform duration-500 hover:-translate-y-1 md:p-8 ${t.wide ? 'md:col-span-2' : ''}`}>
                {t.big && (
                  <>
                    <div className="absolute -bottom-16 -right-10 h-64 w-52 rounded-t-full bg-rose" aria-hidden="true" />
                    <Star className="absolute bottom-24 right-24 h-10 w-10 animate-spin-slow text-lemon" />
                  </>
                )}
                {t.wide && <Star className="absolute -right-3 -top-3 h-20 w-20 animate-spin-slow text-deep/80" />}
                <span className={`relative flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${t.icon}`}>
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className={`relative mt-6 font-display font-extrabold leading-tight ${t.head} ${t.big ? 'text-4xl md:text-5xl' : 'text-2xl'}`}>{item.title}</h3>
                <p className={`relative mt-3 ${t.big ? 'max-w-[34ch] text-lg' : t.wide ? 'max-w-[40ch]' : ''} ${t.sub}`}>{item.text}</p>
              </AnimatedSection>
            )
          })}

          <AnimatedSection delay={0.4} className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] border-2 border-dashed border-plum/50 p-7 md:p-8">
            <Squiggle className="w-24 text-rose" strokeWidth={5} />
            <p className="mt-6 font-display text-2xl font-extrabold leading-tight text-deep">We keep our promises small and our reports honest.</p>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
