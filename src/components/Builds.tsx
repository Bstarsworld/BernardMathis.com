import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Check } from 'lucide-react';
import { BUILDS } from '../data/site';
import { SectionHead, BrowserFrame, Lightbox } from './ui';

const ORDER = ['previs', 'vaultos', 'switchdeck', 'ro3d'];

// All the other products in one section: a tab per product, the main screenshot in a browser frame, thumbnails under it
export const Builds: React.FC = () => {
  const list = ORDER.map((id) => BUILDS.find((b) => b.id === id)!);
  const [tab, setTab] = useState(0);
  const [main, setMain] = useState(0);
  const [lb, setLb] = useState<number | null>(null);
  const b = list[tab];
  const shots = b.shots || [];
  const ro = b.id === 'ro3d';
  const pick = (i: number) => { setTab(i); setMain(0); };
  return (
    <section id="builds" className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-b from-transparent via-white/[0.02] to-transparent">
      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <SectionHead kicker="More I've built" title={<>Software made by a <span className="text-gold">filmmaker</span>.</>}
          text="Each one solves a problem I hit on real productions." />
        <div className="flex flex-wrap gap-2 mb-8">
          {list.map((x, i) => (
            <button key={x.id} onClick={() => pick(i)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-colors ${i === tab ? 'bg-gold text-ink' : 'border border-white/15 text-white/75 hover:text-white hover:bg-white/5'}`}>
              {x.name}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={b.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}
            className="grid lg:grid-cols-[1.3fr_1fr] gap-10 lg:gap-14 items-center">
            <div>
              <BrowserFrame src={shots[main].src} alt={shots[main].t} onClick={() => setLb(main)} />
              {shots.length > 1 && (
                <div className="mt-3 grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {shots.map((s, i) => (
                    <button key={s.src} onClick={() => setMain(i)} aria-label={s.t}
                      className={`w-full aspect-video rounded-lg overflow-hidden border-2 transition-all ${i === main ? 'border-gold' : 'border-transparent opacity-55 hover:opacity-100'}`}>
                      <img src={s.src} alt={s.t} className="w-full h-full object-cover" loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 text-[11px] font-mono tracking-[0.3em] uppercase text-gold">{ro && <Heart className="w-4 h-4 text-pink-300 fill-pink-300/40" />}{b.kicker}</div>
              <h3 className="mt-3 font-display font-extrabold text-white leading-[0.95] text-4xl md:text-6xl">{b.name}</h3>
              <p className="mt-5 text-white/65 leading-relaxed">{b.text}</p>
              {b.points && (
                <ul className="mt-6 grid sm:grid-cols-2 gap-2.5">
                  {b.points.map((p) => <li key={p} className="flex gap-2 text-sm text-white/80"><Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />{p}</li>)}
                </ul>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <Lightbox items={shots} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </section>
  );
};
