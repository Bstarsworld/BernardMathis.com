import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, GraduationCap, FlaskConical } from 'lucide-react';
import { C101 } from '../data/site';
import { Reveal, SectionHead, Lightbox } from './ui';

// a bento grid: the big shots span two columns
const BIG = new Set([0, 1]);

export const Content101: React.FC = () => {
  const [lb, setLb] = useState<number | null>(null);
  return (
    <section id="content101" className="relative py-28 md:py-36 overflow-hidden">
      <div className="absolute -top-40 right-[-20%] w-[70%] h-[60%] rounded-full bg-gold/10 blur-[120px] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHead kicker="Built and launched"
            title={<>A creator school with its <span className="text-gold">own pro toolkit</span>.</>}
            text={<>Content 101 is where creators learn and make. <b className="text-white">The Lecture Hall</b> teaches, <b className="text-white">The Lab</b> does the work: AI editing that turns a talking head into a finished short, captions, shorts from long videos, upscaling, relighting, color grading, a live camera coach and a planner.</>} />
          {/* the one app the site links to: Content 101 is open for sign-ups */}
          <Reveal className="shrink-0 mb-12 md:mb-16">
            <motion.a whileHover={{ scale: 1.04 }} href={C101.url} target="_blank" rel="noopener"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gold text-ink font-bold hover:bg-white transition-colors shadow-[0_0_0_8px_rgba(245,200,76,0.12)]">
              Sign up at content101.app <ArrowUpRight className="w-4 h-4" />
            </motion.a>
          </Reveal>
        </div>
        {/* the two best shots large, the rest in a row of three */}
        <div className="grid grid-cols-6 gap-3 md:gap-4">
          {C101.shots.map((s, i) => (
            <Reveal key={s.src} delay={(i % 3) * 0.06} className={BIG.has(i) ? 'col-span-6 md:col-span-3' : 'col-span-2'}>
              <motion.button whileHover={{ scale: 1.02 }} transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                onClick={() => setLb(i)} className="group relative block w-full h-full rounded-xl overflow-hidden border border-white/10 bg-[#0d0d12] cursor-zoom-in">
                <img src={s.src} alt={s.t} loading="lazy" className="w-full h-full object-cover aspect-[16/10] transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs md:text-sm font-mono text-white">{s.t}</span>
                </div>
              </motion.button>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 grid md:grid-cols-2 gap-4">
          <Reveal><div className="flex gap-4 items-start rounded-2xl border border-white/10 bg-white/[0.03] p-6"><GraduationCap className="w-8 h-8 text-gold shrink-0" /><div><h3 className="font-display font-bold text-white text-lg">The Lecture Hall</h3><p className="mt-1 text-white/60 text-sm leading-relaxed">Video lessons that teach the craft of making content, sitting right next to the tools that do it.</p></div></div></Reveal>
          <Reveal delay={0.1}><div className="flex gap-4 items-start rounded-2xl border border-white/10 bg-white/[0.03] p-6"><FlaskConical className="w-8 h-8 text-gold shrink-0" /><div><h3 className="font-display font-bold text-white text-lg">The Lab</h3><p className="mt-1 text-white/60 text-sm leading-relaxed">Drop a file in, press one button, download the result.</p></div></div></Reveal>
        </div>
      </div>
      <Lightbox items={C101.shots} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </section>
  );
};
