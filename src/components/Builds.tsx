import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Cloud, PenLine, Aperture, Mic2, LayoutGrid, Timer, Gauge, Bot, ArrowLeftRight, Camera, Sun, Boxes, ArrowUpRight, Heart, Check } from 'lucide-react';
import { BUILDS, TOOLBOX, type Build } from '../data/site';
import { Reveal, BrowserFrame, Lightbox } from './ui';

// One product, one full section: a big title, the main screenshot in a browser frame, the rest as thumbnails
export const ProductSection: React.FC<{ id: string; n: number; flip?: boolean }> = ({ id, n, flip = false }) => {
  const b = BUILDS.find((x) => x.id === id) as Build;
  const shots = b.shots || [];
  const [main, setMain] = useState(0);
  const [lb, setLb] = useState<number | null>(null);
  const ro = b.id === 'ro3d';
  return (
    <section id={b.id} className={`relative py-24 md:py-32 overflow-hidden ${n % 2 ? 'bg-gradient-to-b from-transparent via-white/[0.02] to-transparent' : ''}`}>
      {ro && <div className="absolute top-1/4 right-[-10%] w-[55%] h-[60%] rounded-full bg-gradient-to-br from-ember/20 via-pink-400/10 to-transparent blur-[120px] pointer-events-none" />}
      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <Reveal>
          <div className="flex items-baseline gap-4">
            <span className="font-display text-6xl md:text-8xl font-extrabold text-white/[0.06] leading-none select-none">{String(n).padStart(2, '0')}</span>
            <span className="flex items-center gap-2 text-[11px] font-mono tracking-[0.3em] uppercase text-gold">{ro && <Heart className="w-4 h-4 text-pink-300 fill-pink-300/40" />}{b.kicker}</span>
          </div>
        </Reveal>
        <div className="mt-6 grid lg:grid-cols-[1.3fr_1fr] gap-10 lg:gap-14 items-center">
          <Reveal className={flip ? 'lg:order-2' : ''}>
            <motion.div key={main} initial={{ opacity: 0.4, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45 }}>
              <BrowserFrame src={shots[main].src} alt={shots[main].t} onClick={() => setLb(main)} />
            </motion.div>
            {shots.length > 1 && (
              <div className="mt-3 grid grid-cols-3 sm:grid-cols-6 gap-2">
                {shots.map((s, i) => (
                  <button key={s.src} onClick={() => setMain(i)} aria-label={s.t}
                    className={`w-full aspect-video rounded-lg overflow-hidden border-2 transition-all ${i === main ? 'border-gold' : 'border-transparent opacity-55 hover:opacity-100'}`}>
                    <img src={s.src} alt="" className="w-full h-full object-cover" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </Reveal>
          <Reveal delay={0.1} className={flip ? 'lg:order-1' : ''}>
            <h2 className="font-display font-extrabold text-white leading-[0.95] text-5xl md:text-7xl">{b.name}</h2>
            <p className="mt-6 text-white/65 leading-relaxed text-lg">{b.text}</p>
            {b.points && (
              <ul className="mt-7 grid sm:grid-cols-2 gap-2.5">
                {b.points.map((p) => <li key={p} className="flex gap-2 text-sm text-white/80"><Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />{p}</li>)}
              </ul>
            )}
            {b.link && (
              <a href={b.link[0]} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-ink font-bold hover:bg-gold transition-colors">
                {b.link[1]} <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </Reveal>
        </div>
      </div>
      <Lightbox items={shots} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </section>
  );
};

const SMALL_ICON: Record<string, React.ElementType> = { cloud: Cloud, sign: PenLine };
const TOOL_ICONS = [Aperture, Mic2, LayoutGrid, Timer, Gauge, Bot, ArrowLeftRight, Camera, Sun];

// everything else: the smaller builds and the toolbox
export const MoreBuilds: React.FC = () => {
  const small = BUILDS.filter((b) => !b.shots?.length);
  return (
    <section id="builds" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <Reveal><div className="text-[11px] font-mono tracking-[0.3em] uppercase text-gold">And more I built</div></Reveal>
        <Reveal delay={0.05}><h2 className="mt-4 font-display text-4xl md:text-6xl font-bold text-white">The rest of the <span className="text-gold">workshop</span>.</h2></Reveal>
        <div className="mt-12 grid md:grid-cols-2 gap-5">
          {small.map((b, i) => {
            const I = SMALL_ICON[b.id] || Boxes;
            return (
              <Reveal key={b.id} delay={i * 0.1}>
                <motion.div whileHover={{ y: -4 }} className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-7">
                  <div className="w-12 h-12 rounded-xl grid place-items-center bg-white/[0.06] text-gold"><I className="w-6 h-6" /></div>
                  <div className="mt-5 text-[11px] font-mono tracking-[0.25em] uppercase text-gold">{b.kicker}</div>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-white">{b.name}</h3>
                  <p className="mt-2 text-white/60 leading-relaxed">{b.text}</p>
                  {b.link && <a href={b.link[0]} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 text-sm text-gold hover:text-white">{b.link[1]} <ArrowUpRight className="w-4 h-4" /></a>}
                </motion.div>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-16">
          <Reveal><h3 className="font-display text-2xl md:text-3xl font-bold text-white">The toolbox</h3></Reveal>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {TOOLBOX.map((t, i) => {
              const I = TOOL_ICONS[i % TOOL_ICONS.length];
              return (
                <Reveal key={t.name} delay={(i % 3) * 0.06}>
                  <motion.div whileHover={{ y: -4, borderColor: 'rgba(245,200,76,0.45)' }} className="h-full flex gap-4 rounded-xl border border-white/10 bg-white/[0.025] p-5">
                    <I className="w-6 h-6 text-gold shrink-0" />
                    <div>
                      <div className="font-display font-bold text-white">{t.name} <span className="ml-1 text-[10px] font-mono uppercase tracking-wider text-white/40">{t.kind}</span></div>
                      <p className="mt-1.5 text-sm text-white/60 leading-relaxed">{t.text}</p>
                    </div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
