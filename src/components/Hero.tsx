import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type Variants } from 'motion/react';
import { ArrowDown, Play } from 'lucide-react';
import { ME } from '../data/site';
import { LoopVideo, Phone } from './ui';

const EASE = [0.16, 1, 0.3, 1] as const;
const word: Variants = { hidden: { y: '110%' }, show: (i: number) => ({ y: 0, transition: { duration: 1, delay: 0.15 + i * 0.12, ease: EASE } }) };

// Three balanced columns: Bernard's portrait on the left, his name and the pitch in the middle, and the deck of three
// phones (a finished edit and two 3D shots) on the right, each drifting at its own speed as you scroll.
export const Hero: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -240]);
  const yPhoto = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden flex items-center pt-24 pb-16">
      <div className="aurora" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_30%,#07070a_75%)]" />
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 md:px-8 w-full grid lg:grid-cols-[0.82fr_1.25fr_0.95fr] gap-10 lg:gap-8 xl:gap-12 items-center">

        {/* left: Bernard */}
        <motion.div style={{ y: yPhoto }} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1, duration: 1.2, ease: EASE }}
          className="w-[72%] max-w-[330px] mx-auto lg:w-full lg:max-w-none">
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden ring-1 ring-white/10 shadow-[0_50px_120px_-30px_rgba(0,0,0,0.9)]">
            <img src={ME.photo} alt={`${ME.name}, videographer and video systems developer`} className="w-full h-full object-cover object-[50%_30%]" fetchPriority="high" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur text-[10px] font-mono text-white/85 border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 rec" /> {ME.alias} · {ME.location}
            </div>
          </div>
        </motion.div>

        {/* middle: the name and the pitch */}
        <motion.div style={{ opacity: fade }} className="text-center">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-xs font-mono text-white/70">
            <span className="w-2 h-2 rounded-full bg-red-500 rec" /> REC · making videos since age 15
          </motion.div>
          <h1 className="mt-6 font-display font-extrabold tracking-tight leading-[0.88] text-[12.5vw] sm:text-[11vw] lg:text-[3.3rem] xl:text-[4.2rem] 2xl:text-[4.8rem] text-white">
            <span className="block overflow-hidden"><motion.span className="block" variants={word} initial="hidden" animate="show" custom={0}>Bernard</motion.span></span>
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span className="block whitespace-nowrap" variants={word} initial="hidden" animate="show" custom={1}>
                <span className="text-shine">Mathis</span> <span className="text-gold text-[0.62em]">Jr.</span>
              </motion.span>
            </span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 1 }} className="mt-6 text-lg xl:text-xl text-white/80 font-light max-w-xl mx-auto">
            {ME.headline}. I shoot the story, cut it, and now I <span className="text-gold font-semibold">build the systems that edit it</span>.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="mt-8 flex flex-wrap justify-center gap-3">
            <button onClick={() => go('about')} className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gold text-ink font-bold hover:bg-white transition-colors">
              <Play className="w-4 h-4 fill-current" /> Meet Bernard
            </button>
            <button onClick={() => go('studio')} className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/15 text-white hover:bg-white/5 transition-colors">See what I built</button>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="mt-10 flex justify-center gap-6 sm:gap-10 text-white/60">
            {[['17', 'years making video'], ['3', 'brands I run media for'], ['24/7', 'my AI studio can edit']].map(([n, l]) => (
              <div key={l}><div className="font-display text-3xl md:text-4xl font-bold text-white">{n}</div><div className="text-[10px] sm:text-xs font-mono mt-1 uppercase tracking-wider max-w-[9rem]">{l}</div></div>
            ))}
          </motion.div>
        </motion.div>

        {/* right: the deck of three phones, drifting at different speeds */}
        <div className="relative h-[520px] lg:h-[500px] xl:h-[600px] w-full max-w-[520px] mx-auto hidden sm:block">
          <motion.div style={{ y: y2 }} initial={{ opacity: 0, y: 60, rotate: -8 }} animate={{ opacity: 1, rotate: -8 }} transition={{ delay: 0.3, duration: 1.1 }} className="absolute -left-[3%] top-[18%] w-[42%]">
            <Phone><LoopVideo src="/media/3d-butterfly.mp4" poster="/media/3d-butterfly.jpg" className="w-full h-full object-cover" /></Phone>
          </motion.div>
          <motion.div style={{ y: y1 }} initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1 }} transition={{ delay: 0.15, duration: 1.1 }} className="absolute left-[24%] top-[4%] w-[52%] z-10">
            <Phone><LoopVideo src="/media/edit-bernard-3dstudio.mp4" poster="/media/edit-bernard-3dstudio.jpg" className="w-full h-full object-cover" /></Phone>
          </motion.div>
          <motion.div style={{ y: y3 }} initial={{ opacity: 0, y: 60, rotate: 8 }} animate={{ opacity: 1, rotate: 8 }} transition={{ delay: 0.45, duration: 1.1 }} className="absolute -right-[3%] top-[26%] w-[42%]">
            <Phone><LoopVideo src="/media/3d-gallery.mp4" poster="/media/3d-gallery.jpg" className="w-full h-full object-cover" /></Phone>
          </motion.div>
        </div>
      </div>
      <button onClick={() => go('clients')} className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/40 hover:text-white animate-bounce" aria-label="Scroll down"><ArrowDown /></button>
    </section>
  );
};
