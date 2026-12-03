import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { COMPANY } from '../data/site';
import { Reveal, Lightbox } from './ui';
import { IntrepidBot } from './Bot';

// behind the scenes: Bernard on the job, an even bento of real photos; the wide stage shot spans two cells
// so the seven photos fill two rows of four on desktop (click for full screen)
const BehindTheScenes: React.FC = () => {
  const [lb, setLb] = useState<number | null>(null);
  return (
    <div className="relative max-w-7xl mx-auto px-4 md:px-8 mt-24">
      <Reveal><div className="text-[11px] font-mono tracking-[0.3em] uppercase text-gold">Behind the scenes</div></Reveal>
      <Reveal delay={0.05}><h3 className="mt-3 font-display text-3xl md:text-5xl font-bold text-white">On the job.</h3></Reveal>
      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 auto-rows-[210px] sm:auto-rows-[270px] lg:auto-rows-[340px] gap-3 md:gap-4">
        {COMPANY.bts.map((p, i) => (
          <Reveal key={p.src} delay={(i % 4) * 0.07} className={i === 0 ? 'col-span-2' : ''}>
            <motion.button whileHover={{ scale: 1.02 }} transition={{ type: 'spring', stiffness: 300, damping: 24 }} onClick={() => setLb(i)}
              className="group relative block w-full h-full rounded-2xl overflow-hidden border border-white/10 cursor-zoom-in">
              <img src={p.src} alt={p.t} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 p-3 md:p-4 bg-gradient-to-t from-black/85 to-transparent opacity-0 group-hover:opacity-100 transition-opacity text-left">
                <span className="text-xs md:text-sm text-white">{p.t}</span>
              </div>
            </motion.button>
          </Reveal>
        ))}
      </div>
      <Lightbox items={COMPANY.bts} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </div>
  );
};

// Intrepid Media Giant, LLC: the company, its mascot in real 3D, and the work behind the scenes
export const Company: React.FC = () => (
  <section id="company" className="relative py-24 md:py-32 overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_30%_50%,rgba(245,200,76,0.10),transparent_70%)] pointer-events-none" />
    <div className="relative max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
      <Reveal>
        <div className="relative">
          <motion.div className="absolute inset-x-[10%] bottom-[6%] h-10 rounded-[100%] bg-black/60 blur-xl" />
          <IntrepidBot className="h-[460px] md:h-[620px] w-full" />
        </div>
      </Reveal>
      <div>
        <Reveal><div className="text-[11px] font-mono tracking-[0.3em] uppercase text-gold">The company · {COMPANY.since}</div></Reveal>
        <Reveal delay={0.06}>
          <h2 className="mt-4 font-display font-extrabold text-white text-5xl md:text-7xl leading-[0.95]">Intrepid<br /><span className="text-shine">Media Giant</span></h2>
        </Reveal>
        {COMPANY.text.map((p, i) => <Reveal key={i} delay={0.12 + i * 0.06}><p className="mt-5 text-lg text-white/65 leading-relaxed">{p}</p></Reveal>)}
        <Reveal delay={0.25}>
          <div className="mt-6 rounded-2xl border border-gold/25 bg-gold/[0.06] p-5">
            <div className="font-display font-bold text-white">Meet Intrepid Bot</div>
            <p className="mt-1.5 text-sm text-white/65 leading-relaxed">The company's logo and mascot: a robot videographer with a camera in one hand and a mic in the other, a 3D model I made years ago. He finally gets to work here, and he walks along with you as you scroll.</p>
          </div>
        </Reveal>
        <Reveal delay={0.3}>
          <ul className="mt-7 grid sm:grid-cols-2 gap-2.5">
            {COMPANY.points.map((p) => <li key={p} className="flex gap-2 text-sm text-white/80"><Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />{p}</li>)}
          </ul>
        </Reveal>
      </div>
    </div>
    <BehindTheScenes />
  </section>
);
