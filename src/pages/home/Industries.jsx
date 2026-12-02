import AnimatedSection from '../../components/AnimatedSection'
import { SectionTitle, Star, Squiggle } from '../../components/Ui'
import { industries } from '../../content/site'
import { industriesIntro } from '../../content/home'

const styles = [
  'border-2 border-ivory/70 text-ivory hover:bg-ivory hover:text-deep',
  'bg-rose text-aubergine border-2 border-rose hover:bg-lemon hover:border-lemon',
  'border-2 border-ivory/70 text-ivory hover:bg-ivory hover:text-deep',
  'bg-lemon text-aubergine border-2 border-lemon hover:bg-rose hover:border-rose',
  'bg-ivory text-deep border-2 border-ivory hover:bg-rose hover:border-rose hover:text-aubergine',
  'border-2 border-ivory/70 text-ivory hover:bg-ivory hover:text-deep',
  'bg-rose text-aubergine border-2 border-rose hover:bg-lemon hover:border-lemon',
  'border-2 border-ivory/70 text-ivory hover:bg-ivory hover:text-deep',
]
const rot = ['-rotate-1', 'rotate-1', 'rotate-0', '-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', '-rotate-1']

export default function Industries() {
  return (
    <section className="on-dark relative overflow-hidden bg-plum py-20 text-ivory md:py-28" aria-labelledby="industries-title">
      <Star className="absolute right-[6%] top-10 h-20 w-20 animate-spin-slow text-lemon" />
      <Squiggle className="absolute bottom-10 left-[5%] hidden w-36 text-rose md:block" strokeWidth={4} />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle tone="dark" eyebrow={industriesIntro.eyebrow} text={industriesIntro.text}>
          <span id="industries-title">{industriesIntro.heading}</span>
        </SectionTitle>
        <ul className="mt-14 flex flex-wrap gap-3 md:gap-4">
          {industries.map((it, i) => {
            const Icon = it.icon
            return (
              <li key={it.name}>
                <AnimatedSection delay={i * 0.05}>
                  <span className={`inline-flex cursor-default items-center gap-3 rounded-full px-5 py-3 font-display text-[clamp(1.25rem,3vw,2.5rem)] font-extrabold leading-none transition-all duration-300 hover:-translate-y-1 hover:rotate-0 md:px-7 md:py-4 ${styles[i % styles.length]} ${rot[i % rot.length]}`}>
                    <Icon className="h-[0.8em] w-[0.8em]" aria-hidden="true" />
                    {it.name}
                  </span>
                </AnimatedSection>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
