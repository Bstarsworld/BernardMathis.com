import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type Variants } from 'motion/react';
import { ArrowDown, Play } from 'lucide-react';
import { ME } from '../data/site';
import { LoopVideo, Phone } from './ui';

const word: Variants = { hidden: { y: '110%' }, show: (i: number) => ({ y: 0, transition: { duration: 1, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] as const } }) };

export const Hero: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -240]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden flex items-center pt-24 pb-16">
      <div className="aurora" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_30%,#07070a_75%)]" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full grid lg:grid-cols-[1.15fr_1fr] gap-14 items-center">
        <motion.div style={{ opacity: fade }}>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-xs font-mono text-white/70">
            <span className="w-2 h-2 rounded-full bg-red-500 rec" /> REC · making videos since age 15
          </motion.div>
          <h1 className="mt-6 font-display font-extrabold tracking-tight leading-[0.88] text-[14.5vw] sm:text-[11vw] lg:text-[5.6rem] xl:text-[6.3rem] text-white">
            {['Bernard', 'Mathis'].map((w, i) => (
              <span key={w} className="block overflow-hidden"><motion.span className={`block ${i === 1 ? 'text-shine' : ''}`} variants={word} initial="hidden" animate="show" custom={i}>{w}</motion.span></span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 1 }} className="mt-6 text-lg md:text-2xl text-white/80 font-light max-w-xl">
            {ME.headline}. I shoot the story, cut it, and now I <span className="text-gold font-semibold">build the systems that edit it</span>.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="mt-9 flex flex-wrap gap-3">
            <button onClick={() => go('studio')} className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gold text-ink font-bold hover:bg-white transition-colors">
              <Play className="w-4 h-4 fill-current" /> See what I built
            </button>
            <button onClick={() => go('work')} className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/15 text-white hover:bg-white/5 transition-colors">Watch the films</button>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="mt-12 flex gap-6 sm:gap-10 text-white/60">
            {[['17', 'years making video'], ['16', 'age at first music video'], ['24/7', 'my Autopilot can edit']].map(([n, l]) => (
              <div key={l}><div className="font-display text-3xl md:text-4xl font-bold text-white">{n}</div><div className="text-xs font-mono mt-1 uppercase tracking-wider">{l}</div></div>
            ))}
          </motion.div>
        </motion.div>

        {/* Bernard himself, with two phones of his 3D work drifting at different speeds around him */}
        <div className="relative order-first lg:order-none px-[6%] sm:px-[12%] lg:px-[10%] py-4">
          <motion.div style={{ y: y1 }} initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1, duration: 1.2, ease: [0.16, 1, 0.3, 1] as const }} className="relative">
            <div className="relative aspect-[4/5] rounded-[2.2rem] overflow-hidden ring-1 ring-white/10 shadow-[0_50px_120px_-30px_rgba(0,0,0,0.9)]">
              <img src={ME.photo} alt={`${ME.name}, videographer and video systems developer`} className="w-full h-full object-cover object-[50%_30%]" fetchPriority="high" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-5 md:p-6">
                <div className="font-display text-xl md:text-2xl font-bold text-white">{ME.name}</div>
                <div className="text-xs md:text-sm font-mono text-gold">{ME.alias} · {ME.location}</div>
              </div>
            </div>
          </motion.div>
          {/* two phones of his 3D work at the edges, drifting at their own speeds */}
          <motion.div style={{ y: y2 }} initial={{ opacity: 0, y: 60, rotate: -9 }} animate={{ opacity: 1, rotate: -9 }} transition={{ delay: 0.45, duration: 1.1 }} className="hidden sm:block absolute -left-[4%] top-[16%] w-[26%] z-10">
            <Phone><LoopVideo src="/media/3d-butterfly.mp4" poster="/media/3d-butterfly.jpg" className="w-full h-full object-cover" /></Phone>
          </motion.div>
          <motion.div style={{ y: y3 }} initial={{ opacity: 0, y: 60, rotate: 9 }} animate={{ opacity: 1, rotate: 9 }} transition={{ delay: 0.6, duration: 1.1 }} className="hidden sm:block absolute -right-[4%] top-[46%] w-[26%] z-10">
            <Phone><LoopVideo src="/media/edit-bernard-3dstudio.mp4" poster="/media/edit-bernard-3dstudio.jpg" className="w-full h-full object-cover" /></Phone>
          </motion.div>
        </div>
      </div>
      <button onClick={() => go('clients')} className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/40 hover:text-white animate-bounce" aria-label="Scroll down"><ArrowDown /></button>
    </section>
  );
};
