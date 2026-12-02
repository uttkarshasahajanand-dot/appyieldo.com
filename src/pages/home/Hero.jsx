import { motion } from 'framer-motion'
import HeroArt from '../../components/HeroArt'
import { ButtonLink, Mark, Eyebrow } from '../../components/Ui'
import { hero } from '../../content/home'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-mist pb-14 pt-32 md:pb-24 md:pt-40" aria-labelledby="hero-title">
      <div className="paper-dots pointer-events-none absolute -left-10 top-24 hidden h-56 w-56 opacity-70 md:block" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-12 lg:gap-6">
        <motion.div
          className="lg:col-span-6"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Eyebrow className="mb-6 rounded-full border-2 border-plum bg-ivory px-4 py-2">{hero.eyebrow}</Eyebrow>
          <h1 id="hero-title" className="font-display text-[clamp(3.1rem,7.6vw,6.4rem)] font-extrabold leading-[0.94] text-deep">
            {hero.before}
            <Mark color="lemon">{hero.accent}</Mark>
          </h1>
          <p className="mt-7 max-w-[54ch] text-lg text-body md:text-xl">{hero.text}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <ButtonLink to="/quote" variant="plum">Get a quote</ButtonLink>
            <ButtonLink to="/service" variant="outline" arrow={false}>Explore services</ButtonLink>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3">
            {hero.chips.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2 font-semibold text-deep">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rose text-aubergine"><Icon className="h-4 w-4" aria-hidden="true" /></span>
                {text}
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div
          className="lg:col-span-6"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroArt />
        </motion.div>
      </div>
    </section>
  )
}
