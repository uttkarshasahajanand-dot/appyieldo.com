import { Download, Users, Coins } from 'lucide-react'
import { Phone, ScreenAcquire, ScreenGrowth, Scaled } from './Phone'
import { Star, Squiggle } from './Ui'

function Chip({ icon: Icon, label, className = '', tint = 'bg-lemon', delay = '0s', rot = '0deg' }) {
  return (
    <div className={`absolute z-30 animate-float ${className}`} style={{ '--r': rot, animationDelay: delay }}>
      <div className="flex items-center gap-2.5 rounded-full border-2 border-plum bg-ivory py-2 pl-2 pr-5 font-display text-[0.95rem] font-bold text-deep shadow-pop">
        <span className={`flex h-9 w-9 items-center justify-center rounded-full ${tint} text-aubergine`}><Icon className="h-[18px] w-[18px]" aria-hidden="true" /></span>
        {label}
      </div>
    </div>
  )
}

/** Hero composition: two overlapping phones, floating chips and playful shapes. Illustrative only. */
export default function HeroArt() {
  return (
    <figure className="relative m-0">
      <Scaled w={560} h={600} minScale={0.74}>
        {/* backdrop shapes */}
        <div className="absolute left-[120px] top-[60px] h-[500px] w-[330px] rounded-t-full bg-rose" />
        <div className="absolute left-[336px] top-[18px] h-[170px] w-[170px] rounded-full bg-lemon" />
        <div className="absolute left-[24px] top-[400px] h-[120px] w-[120px] rounded-full border-[14px] border-plum/90" />
        <Star className="absolute left-[40px] top-[96px] h-14 w-14 animate-spin-slow text-lemon" />
        <Star className="absolute right-[18px] top-[330px] h-8 w-8 animate-wiggle text-deep" />
        <Squiggle className="absolute bottom-[26px] right-[40px] w-[150px] text-deep" strokeWidth={4} />
        <div className="paper-dots absolute right-[6px] top-[200px] h-[110px] w-[110px] opacity-80" />

        {/* phones */}
        <div className="absolute left-[60px] top-[140px] z-10 animate-float-slow" style={{ '--r': '-8deg', transform: 'rotate(-8deg)' }}>
          <Phone><ScreenAcquire /></Phone>
        </div>
        <div className="absolute left-[238px] top-[84px] z-20 animate-float" style={{ '--r': '6deg', transform: 'rotate(6deg)', animationDelay: '-2s' }}>
          <Phone><ScreenGrowth /></Phone>
        </div>

        {/* chips */}
        <Chip icon={Download} label="New installs" className="left-[-6px] top-[70px]" tint="bg-lemon" rot="-3deg" delay="-1s" />
        <Chip icon={Users} label="Subscribers" className="right-[-4px] top-[250px]" tint="bg-rose" rot="3deg" delay="-3s" />
        <Chip icon={Coins} label="Ad revenue" className="left-[10px] bottom-[34px]" tint="bg-lemon" rot="-2deg" delay="-4.5s" />
      </Scaled>
      <figcaption className="mt-2 text-center text-[0.8rem] font-semibold tracking-wide text-deep/80">Illustrative sample screens</figcaption>
    </figure>
  )
}
