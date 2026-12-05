import React from 'react';
import { motion } from 'motion/react';
import { Check, Play, Rocket } from 'lucide-react';
import { ME, SHOWS, SHOW_VIDEOS } from '../data/site';
import { WorkItem } from '../types';
import { Reveal, SectionHead, LoopVideo } from './ui';

const LAUNCH = `mailto:${ME.email}?subject=${encodeURIComponent('Launch my show')}`;

// The brands Bernard helps run, and the pitch: he can launch your show or platform too
export const Shows: React.FC<{ onPlay: (w: WorkItem) => void }> = ({ onPlay }) => (
  <section id="shows" className="relative py-24 md:py-32 overflow-hidden">
    <div className="absolute -top-32 left-[-15%] w-[60%] h-[55%] rounded-full bg-ember/10 blur-[120px] pointer-events-none" />
    <div className="relative max-w-7xl mx-auto px-4 md:px-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <SectionHead kicker="Shows I help run"
          title={<>I get shows <span className="text-gold">off the ground</span>.</>}
          text="Got an idea for a music platform, a podcast or a digital video series? I help you launch it: the concept, the set, the cameras, the sound, the edit and the channel. Here are two I run today." />
        <Reveal className="shrink-0 mb-12 md:mb-16">
          <motion.a whileHover={{ scale: 1.04 }} href={LAUNCH}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gold text-ink font-bold hover:bg-white transition-colors shadow-[0_0_0_8px_rgba(245,200,76,0.12)]">
            <Rocket className="w-4 h-4" /> Launch your show
          </motion.a>
        </Reveal>
      </div>
      <div className="grid lg:grid-cols-2 gap-8">
        {SHOWS.map((s, i) => {
          const v = SHOW_VIDEOS.find((x) => x.id === s.video)!;
          return (
            <Reveal key={s.id} delay={i * 0.1}>
              <div className="h-full rounded-3xl border border-white/10 bg-white/[0.03] overflow-hidden">
                <div className="relative aspect-video bg-black">
                  <LoopVideo src={`/media/${s.loop}.mp4`} poster={`/media/${s.loop}.jpg`} className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <img src={s.logo} alt={s.name} className="absolute top-4 left-4 h-9 md:h-11 w-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]" loading="lazy" />
                  <button onClick={() => onPlay(v)} className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-sm font-bold hover:bg-gold hover:text-ink transition-colors">
                    <Play className="w-4 h-4 fill-current" /> Watch an episode
                  </button>
                </div>
                <div className="p-6 md:p-8">
                  <div className="text-[11px] font-mono tracking-[0.25em] uppercase text-gold">{s.role}</div>
                  <h3 className="mt-2 font-display text-2xl md:text-3xl font-bold text-white">{s.name}</h3>
                  <p className="mt-3 text-white/65 leading-relaxed">{s.text}</p>
                  <ul className="mt-5 grid sm:grid-cols-2 gap-2.5">
                    {s.points.map((p) => <li key={p} className="flex gap-2 text-sm text-white/80"><Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />{p}</li>)}
                  </ul>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);
