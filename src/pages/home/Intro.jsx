import AnimatedSection from '../../components/AnimatedSection'
import { ButtonLink, Eyebrow, Frame, Star, Squiggle, sized } from '../../components/Ui'
import { intro, stageImages } from '../../content/home'

const markCls = { rose: 'bg-rose/70', lemon: 'bg-lemon' }

export default function Intro() {
  return (
    <section className="relative overflow-hidden bg-ivory py-20 md:py-28" aria-labelledby="intro-title">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <AnimatedSection>
            <Eyebrow className="mb-6">{intro.eyebrow}</Eyebrow>
            <h2 id="intro-title" className="font-display text-[clamp(2.4rem,5.4vw,4.6rem)] font-extrabold leading-[1.04] text-deep">
              {intro.lines.map((l, i) =>
                l.mark ? (
                  <span key={i} className={`rounded-xl px-2 ${markCls[l.mark]} [box-decoration-break:clone]`}>{l.t}</span>
                ) : (
                  <span key={i}>{l.t}</span>
                ),
              )}
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <p className="mt-8 max-w-[56ch] text-lg text-body md:text-xl">{intro.text}</p>
            <div className="mt-8 flex items-center gap-6">
              <ButtonLink to={intro.link.to} variant="outline">{intro.link.label}</ButtonLink>
              <Squiggle className="hidden w-24 text-rose sm:block" strokeWidth={4} />
            </div>
          </AnimatedSection>
        </div>

        {/* offset collage */}
        <AnimatedSection delay={0.15} direction="left" className="lg:col-span-5">
          <div className="relative mx-auto h-[480px] w-full max-w-[460px] sm:h-[540px]">
            <div className="absolute right-2 top-0 h-52 w-52 rounded-full bg-rose sm:h-64 sm:w-64" aria-hidden="true" />
            <Frame src={sized(stageImages[0], 520, 700)} alt="" shape="arch" className="absolute right-6 top-8 h-[330px] w-[56%] shadow-soft sm:h-[390px]" />
            <Frame src={sized(stageImages[1], 520, 520)} alt="" shape="round" className="absolute bottom-6 left-0 h-[200px] w-[52%] -rotate-3 border-4 border-ivory shadow-soft sm:h-[230px]" />
            <Star className="absolute left-[12%] top-10 h-14 w-14 animate-spin-slow text-lemon" />
            <div className="absolute bottom-0 right-0 max-w-[15rem] rounded-2xl bg-plum px-5 py-4 font-display text-sm font-bold leading-snug text-ivory shadow-lift">
              {intro.caption}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
