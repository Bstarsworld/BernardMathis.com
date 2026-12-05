import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Film, AudioLines, Clapperboard, Box, Rocket } from 'lucide-react';
import { LOOPS, STUDIO_STEPS, STUDIO_SCREENS } from '../data/site';
import { Reveal, SectionHead, LoopVideo, BrowserFrame, Lightbox } from './ui';

const ICONS = [Film, AudioLines, Clapperboard, Box, Rocket];
const SHOWN = ['3d-diorama', '3d-blocks', '3d-gallery', '3d-butterfly', '3d-posters', '3d-brands'];

export const Studio: React.FC = () => {
  const shots = STUDIO_SCREENS.map((b) => ({ src: b.shot, t: b.name }));
  const [lb, setLb] = useState<number | null>(null);
  return (
    <section id="studio" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHead kicker="Flagship build · The Studio"
          title={<>I built an AI studio that <span className="text-gold">edits like a pro team</span>.</>}
          text="Drop in a raw take, or skip the camera and let an AI avatar present it. My system hands back a finished, polished edit: custom 3D animation made for that video alone, motion graphics, captions and sound, with no editor in the loop." />

        {/* the pipeline: five stages, a light running through them */}
        <div className="relative">
          <div className="hidden lg:block absolute top-[38px] left-[10%] right-[10%] h-px bg-white/10"><div className="flow-line absolute inset-0" /></div>
          <div className="grid gap-4 lg:grid-cols-5">
            {STUDIO_STEPS.map((s, i) => {
              const I = ICONS[i];
              return (
                <Reveal key={s.k} delay={i * 0.1}>
                  <div className="relative h-full rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-gold/40 hover:bg-white/[0.05] transition-colors group">
                    <div className="relative z-10 w-[52px] h-[52px] rounded-xl grid place-items-center bg-[#111116] border border-white/10 text-gold group-hover:scale-110 transition-transform"><I className="w-6 h-6" /></div>
                    <div className="mt-4 text-[11px] font-mono text-white/40">0{i + 1}</div>
                    <h3 className="mt-1 font-display text-lg font-bold text-white">{s.k}</h3>
                    <p className="mt-2 text-sm text-white/60 leading-relaxed">{s.d}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* the 3D looks, playing */}
        <div className="mt-20">
          <SectionHead kicker="Custom 3D, rendered per video" title={<>Every cutaway is a <span className="text-gold">real 3D scene</span>.</>}
            text="Built from what the speaker actually says, made for that video alone. A few of the looks:" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {LOOPS.filter((l) => SHOWN.includes(l.id)).map((l, i) => (
              <Reveal key={l.id} delay={(i % 6) * 0.06}>
                <motion.div whileHover={{ y: -6 }} className="group relative rounded-2xl overflow-hidden border border-white/10 bg-black aspect-[960/1140]">
                  <LoopVideo src={`/media/${l.id}.mp4`} poster={`/media/${l.id}.jpg`} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                    <h3 className="font-display font-bold text-white text-sm md:text-base">{l.title}</h3>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Mission Control and Money Printer AI */}
        <div className="mt-20 grid lg:grid-cols-2 gap-8">
          {STUDIO_SCREENS.map((b, i) => (
            <Reveal key={b.id} delay={i * 0.1}>
              <div className="h-full">
                <BrowserFrame src={b.shot} alt={b.name} onClick={() => setLb(i)} />
                <div className="mt-5">
                  <div className="text-[11px] font-mono tracking-[0.25em] uppercase text-gold">{b.kicker}</div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">{b.name}</h3>
                  <p className="mt-2 text-white/60 leading-relaxed">{b.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <Lightbox items={shots} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </section>
  );
};
