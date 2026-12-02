import AnimatedSection from '../../components/AnimatedSection'
import { ButtonLink, Frame, NumLabel, Star, sized } from '../../components/Ui'
import { aboutHome } from '../../content/home'
import { about } from '../../content/site'
import { services } from '../../content/services'

export default function AboutSplit() {
  return (
    <section className="bg-ivory py-20 md:py-28" aria-labelledby="about-title">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-12">
        {/* sticky label */}
        <div className="lg:col-span-3">
          <div className="lg:sticky lg:top-32">
            <NumLabel n="02">{aboutHome.eyebrow}</NumLabel>
            <p className="mt-5 max-w-[22ch] text-body">Warm, plain-spoken and respectful of the people who use your app.</p>
          </div>
        </div>

        <div className="lg:col-span-9">
          <AnimatedSection>
            <h2 id="about-title" className="max-w-4xl font-display text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold leading-[1.05] text-deep">{aboutHome.heading}</h2>
          </AnimatedSection>

          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            <AnimatedSection>
              <div className="relative">
                <Frame src={sized(services[0].image, 640, 820)} alt="" shape="arch" className="aspect-[4/5] w-full" />
                <Star className="absolute -left-4 top-10 h-12 w-12 animate-spin-slow text-lemon" />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.12} className="sm:mt-20">
              <Frame src={sized(services[2].image, 640, 640)} alt="" shape="leaf" className="aspect-square w-full" />
              <div className="mt-6 space-y-4">
                {aboutHome.text.map((p) => <p key={p} className="max-w-[48ch]">{p}</p>)}
                <ButtonLink to="/about" variant="outline">Read our story</ButtonLink>
              </div>
            </AnimatedSection>
          </div>

          <ol className="mt-16 border-t-2 border-plum">
            {about.values.map((v, i) => (
              <li key={v.title}>
                <AnimatedSection delay={i * 0.05}>
                  <div className="group grid items-baseline gap-2 border-b border-line py-6 transition-colors hover:bg-cream sm:grid-cols-[4rem_1fr_1.4fr] sm:px-3">
                    <span className="font-display text-xl font-extrabold text-rose [-webkit-text-stroke:1px_#6554C0]">0{i + 1}</span>
                    <h3 className="font-display text-2xl font-extrabold text-deep">{v.title}</h3>
                    <p className="max-w-[44ch]">{v.text}</p>
                  </div>
                </AnimatedSection>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
