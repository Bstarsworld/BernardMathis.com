import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Heart, Play } from 'lucide-react';
import { BUILDS, CREATIONS, EDIT, type Build } from '../data/site';
import { Reveal, SectionHead, BrowserFrame, Lightbox, Phone } from './ui';

const TOOLS = ['previs', 'vaultos', 'switchdeck', 'ro3d'].map((id) => BUILDS.find((b) => b.id === id)!);

// a finished edit from The Studio: plays with sound on a tap
const EditPhone: React.FC = () => {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  const start = () => { setOn(true); requestAnimationFrame(() => ref.current?.play().catch(() => {})); };
  return (
    <div className="w-[58%] max-w-[230px] mx-auto sm:w-full">
      <Phone>
        <video ref={ref} src={`/media/${EDIT.id}.mp4`} poster={`/media/${EDIT.id}.jpg`} preload="none" playsInline controls={on} className="w-full h-full object-cover" />
        {!on && (
          <button onClick={start} className="absolute inset-0 grid place-items-center bg-black/25 hover:bg-black/10 transition-colors group" aria-label={`Play ${EDIT.title}`}>
            <span className="w-14 h-14 rounded-full bg-gold text-ink grid place-items-center shadow-[0_0_0_8px_rgba(245,200,76,0.18)] group-hover:scale-110 transition-transform"><Play className="w-6 h-6 fill-current ml-1" /></span>
          </button>
        )}
      </Phone>
      <p className="mt-3 text-center text-xs text-white/55">{EDIT.note}</p>
    </div>
  );
};

// One creation: the pictures on one side (thumbnails switch the big one, a click opens it full screen), the words on the other.
// Every creation uses this same layout, so none of them takes over the page.
const Feature: React.FC<{ b: Build; flip?: boolean }> = ({ b, flip }) => {
  const [main, setMain] = useState(0);
  const [lb, setLb] = useState<number | null>(null);
  const pictures = (
    <div>
      <BrowserFrame src={b.shots[main].src} alt={b.shots[main].t} onClick={() => setLb(main)} />
      {b.shots.length > 1 && (
        <div className="mt-3 grid grid-cols-3 sm:grid-cols-6 gap-2">
          {b.shots.map((s, i) => (
            <button key={s.src} onClick={() => setMain(i)} aria-label={s.t} aria-pressed={i === main}
              className={`w-full aspect-video rounded-lg overflow-hidden border-2 transition-all ${i === main ? 'border-gold' : 'border-transparent opacity-55 hover:opacity-100'}`}>
              <img src={s.src} alt="" className="w-full h-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
  // the full-screen viewer stays outside Reveal: a moving parent would trap it
  return (
    <>
    <Reveal className={`grid gap-8 lg:gap-14 items-center ${flip ? 'lg:grid-cols-[1fr_1.3fr]' : 'lg:grid-cols-[1.3fr_1fr]'}`}>
      <div className={`min-w-0 ${flip ? 'lg:order-2' : ''}`}>
        {b.id === 'studio' ? <div className="grid sm:grid-cols-[1fr_30%] gap-6 sm:gap-5 items-center"><div className="min-w-0">{pictures}</div><EditPhone /></div> : pictures}
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-2 text-[11px] font-mono tracking-[0.25em] uppercase text-gold">{b.id === 'ro3d' && <Heart className="w-4 h-4 shrink-0 text-pink-300 fill-pink-300/40" />}{b.kicker}</div>
        <h3 className="mt-3 font-display font-extrabold text-white leading-[0.95] text-4xl md:text-5xl xl:text-6xl">{b.name}</h3>
        <p className="mt-5 text-white/65 leading-relaxed">{b.text}</p>
        <ul className="mt-6 grid sm:grid-cols-2 gap-2.5">
          {b.points.map((p) => <li key={p} className="flex gap-2 text-sm text-white/80"><Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />{p}</li>)}
        </ul>
        {b.link && (
          <motion.a whileHover={{ scale: 1.03 }} href={b.link.url} target="_blank" rel="noopener"
            className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gold text-ink font-bold hover:bg-white transition-colors">
            {b.link.label} <ArrowUpRight className="w-4 h-4 shrink-0" />
          </motion.a>
        )}
      </div>
    </Reveal>
    <Lightbox items={b.shots} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </>
  );
};

export const Creations: React.FC = () => {
  const [tab, setTab] = useState(0);
  return (
    <section id="creations" className="relative py-24 md:py-32 overflow-hidden scroll-mt-10">
      <div className="absolute top-[-6%] right-[-20%] w-[70%] h-[1000px] rounded-full bg-gold/[0.07] blur-[120px] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <SectionHead kicker="My creations" title={<>Things I <span className="text-gold">built</span>.</>}
          text="Apps, games and systems I made myself, from a free recording studio to a science world for kids." />
        <div className="space-y-24 md:space-y-32">
          {CREATIONS.map((b, i) => <div key={b.id} id={b.id} className="scroll-mt-28"><Feature b={b} flip={i % 2 === 1} /></div>)}
        </div>

        {/* the tools for his own shoots: a tab each */}
        <div id="builds" className="mt-24 md:mt-32 pt-16 md:pt-20 border-t border-white/10 scroll-mt-10">
          <Reveal>
            <h3 className="font-display text-3xl md:text-4xl font-bold text-white">And the tools behind my own work</h3>
            <p className="mt-3 text-white/65">Made for my own shoots, my footage and my wife's design work.</p>
          </Reveal>
          <div className="flex flex-wrap gap-2 mt-8 mb-10">
            {TOOLS.map((x, i) => (
              <button key={x.id} onClick={() => setTab(i)} aria-pressed={i === tab}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-colors ${i === tab ? 'bg-gold text-ink' : 'border border-white/15 text-white/75 hover:text-white hover:bg-white/5'}`}>
                {x.name}
              </button>
            ))}
          </div>
          <Feature key={TOOLS[tab].id} b={TOOLS[tab]} />
        </div>
      </div>
    </section>
  );
};
