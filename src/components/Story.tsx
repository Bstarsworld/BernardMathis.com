import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ME, STORY } from '../data/site';
import { Reveal, SectionHead } from './ui';

// the redesigned background: a portrait, the story so far on a line that fills as you scroll
export const Story: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const fill = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  return (
    <section id="story" className="relative py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-[0.9fr_1.1fr] gap-14 items-start">
        <div className="lg:sticky lg:top-28">
          <SectionHead kicker="Background & expertise" title={<>A lifelong videographer who <span className="text-gold">learned to build</span>.</>} />
          <Reveal>
            <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-[4/5] max-w-md">
              <img src={ME.photo} alt={ME.name} className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 p-6">
                <div className="font-display text-2xl font-bold text-white">{ME.name}</div>
                <div className="text-sm font-mono text-gold">{ME.alias} · {ME.location}</div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-white/65 leading-relaxed">
              I've been making videos since I was 15 and shot my first music video at 16. It has been my lifelong passion: filming, editing, color and sound. Today I run {ME.company}, and I put the same eye into software. I design and build the systems that make video, from an AI editing studio to a creator school, so a single person can produce like a full team.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="relative pl-8 md:pl-12">
          <div className="absolute left-2 md:left-4 top-2 bottom-2 w-px bg-white/10" />
          <motion.div className="absolute left-2 md:left-4 top-2 w-px bg-gradient-to-b from-gold to-ember" style={{ height: fill }} />
          {STORY.map((s, i) => (
            <Reveal key={s.title} delay={0.05} className="relative pb-14 last:pb-0">
              <span className="absolute -left-[30px] md:-left-[38px] top-1.5 w-4 h-4 rounded-full bg-ink border-2 border-gold shadow-[0_0_0_6px_rgba(245,200,76,0.12)]" />
              <div className="text-sm font-mono text-gold tracking-wider">{s.when}</div>
              <h3 className="mt-1.5 font-display text-2xl md:text-3xl font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-white/60 leading-relaxed max-w-xl">{s.text}</p>
              {i === STORY.length - 1 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {['Videography', 'Editing', 'Color', 'Sound', 'AI systems', 'Full-stack apps', 'Real-time 3D', 'Automation'].map((t) => (
                    <span key={t} className="px-3 py-1.5 rounded-full text-xs font-mono border border-white/10 bg-white/[0.04] text-white/75">{t}</span>
                  ))}
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
