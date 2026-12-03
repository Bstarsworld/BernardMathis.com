import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { COMPANY } from '../data/site';
import { Reveal } from './ui';
import { IntrepidBot } from './Bot';

// Intrepid Media Giant, LLC: the company, and its mascot in real 3D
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
  </section>
);
