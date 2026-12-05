import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Users } from 'lucide-react';
import { ME, STORY, AFFILIATIONS } from '../data/site';
import { Reveal, SectionHead } from './ui';

// Background & expertise: the family photo beside the story so far, on a line that fills as you scroll
export const Story: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const fill = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-[0.95fr_1.05fr] gap-14 items-start">
        <div className="lg:sticky lg:top-24">
          <SectionHead kicker="Who I am · a lifelong videographer who learned to build" title={<>Meet <span className="text-gold">Bernard Mathis Jr.</span></>} />
          <Reveal>
            <figure className="relative rounded-3xl overflow-hidden border border-white/10 max-w-lg shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]">
              <img src={ME.family} alt={`${ME.name} with his family`} className="w-full h-auto block" loading="lazy" />
              <figcaption className="absolute bottom-3 left-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/55 backdrop-blur text-xs font-mono text-white/90">
                <Users className="w-3.5 h-3.5 text-gold" /> The reason behind all of it
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.05}>
            <figure className="relative mt-6 rounded-3xl overflow-hidden border border-white/10 max-w-lg aspect-video bg-black shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]">
              <video src="/media/then-now.mp4" poster="/media/then-now.jpg" className="w-full h-full object-cover block"
                autoPlay muted loop playsInline preload="metadata" aria-label={`${ME.name} at 15 in his first music video, then today`} />
              <figcaption className="absolute top-3 right-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/55 backdrop-blur text-xs font-mono text-white/90">
                Age 15 <span className="text-gold">→</span> now
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg text-white/65 leading-relaxed">
              I'm a digital media producer from LA. I've been making videos since I was 15: more than ten years of AV, live sound, livestreaming
              and virtual production, from church services and packed venues to radio sessions and podcasts. Today I run {ME.company}, I'm one of
              the founders of Pressers Radio, I run the media for Living Your Life Without Limits, and I build the systems that let one person produce like a full team.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-6 flex flex-wrap gap-2 max-w-lg">
              {AFFILIATIONS.map((a) => <span key={a} className="px-3 py-1.5 rounded-full text-xs font-mono border border-gold/25 bg-gold/[0.06] text-white/85">{a}</span>)}
            </div>
          </Reveal>
        </div>

        <div ref={ref} className="relative pl-8 md:pl-12">
          <div className="absolute left-2 md:left-4 top-2 bottom-2 w-px bg-white/10" />
          <motion.div className="absolute left-2 md:left-4 top-2 w-px bg-gradient-to-b from-gold to-ember" style={{ height: fill }} />
          {STORY.map((s, i) => (
            <Reveal key={s.title} delay={0.05} className="relative pb-12 last:pb-0">
              <span className="absolute -left-[30px] md:-left-[38px] top-1.5 w-4 h-4 rounded-full bg-ink border-2 border-gold shadow-[0_0_0_6px_rgba(245,200,76,0.12)]" />
              <div className="text-sm font-mono text-gold tracking-wider">{s.when}</div>
              <h3 className="mt-1.5 font-display text-2xl md:text-[1.75rem] font-bold text-white leading-tight">{s.title}</h3>
              <p className="mt-2 text-white/60 leading-relaxed max-w-xl">{s.text}</p>
              {i === STORY.length - 1 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {['Videography', 'Editing & color', 'Live sound & AV', 'Livestreaming', 'Virtual production', 'Dante / NDI', 'Unreal Engine', 'AI systems', 'Full-stack apps'].map((t) => (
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
