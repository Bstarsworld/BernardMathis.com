import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Film, AudioLines, Clapperboard, Box, Rocket } from 'lucide-react';
import { LOOPS, STUDIO_STEPS, STUDIO_STATS, BUILDS } from '../data/site';
import { Reveal, SectionHead, LoopVideo, CountUp, BrowserFrame, Lightbox } from './ui';

const ICONS = [Film, AudioLines, Clapperboard, Box, Rocket];

export const Studio: React.FC = () => {
  const shots = BUILDS.filter((b) => b.shot).map((b) => ({ src: b.shot as string, t: b.name }));
  const [lb, setLb] = useState<number | null>(null);
  return (
    <section id="studio" className="relative py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHead kicker="Flagship build · The Studio"
          title={<>I built an AI studio that <span className="text-gold">edits like a pro team</span>.</>}
          text="Drop in a raw take, or just name a topic. My system transcribes every word, storyboards the whole video, renders custom 3D animation for that video alone, adds real company logos, motion graphics and sound, and hands back a finished, mastered edit. It runs on one GPU in a closet, around the clock." />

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

        {/* numbers */}
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STUDIO_STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent p-6">
                <div className="font-display text-[1.7rem] sm:text-4xl md:text-5xl font-extrabold text-white whitespace-nowrap"><CountUp to={s.n} suffix={s.suffix} /></div>
                <div className="mt-2 text-sm text-white/55">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* the 3D looks, playing */}
        <div className="mt-28">
          <SectionHead kicker="Custom 3D, rendered per video" title={<>Every cutaway is a <span className="text-gold">real 3D scene</span>.</>}
            text="No stock footage: the system builds a photographed 3D shot from what the speaker actually says, with real depth of field, motion blur and soft shadows. Here are the looks it picks from." />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
            {LOOPS.map((l, i) => (
              <Reveal key={l.id} delay={(i % 3) * 0.08}>
                <motion.div whileHover={{ y: -6 }} className="group relative rounded-2xl overflow-hidden border border-white/10 bg-black aspect-[960/1140]">
                  <LoopVideo src={`/media/${l.id}.mp4`} poster={`/media/${l.id}.jpg`} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  <div className="absolute inset-x-0 bottom-0 p-4 md:p-5 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                    <h3 className="font-display font-bold text-white text-base md:text-xl">{l.title}</h3>
                    <p className="mt-1 text-xs md:text-sm text-white/65 leading-snug">{l.note}</p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* the cockpit and the switch */}
        <div className="mt-28 grid lg:grid-cols-2 gap-8">
          {BUILDS.filter((b) => b.shot).map((b, i) => (
            <Reveal key={b.id} delay={i * 0.1}>
              <div className="h-full">
                <BrowserFrame src={b.shot as string} alt={b.name} onClick={() => setLb(i)} />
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
