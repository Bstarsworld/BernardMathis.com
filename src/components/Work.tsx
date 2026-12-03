import React from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import { WORK } from '../data/site';
import { WorkItem } from '../types';
import { Reveal, SectionHead } from './ui';

export const Work: React.FC<{ onPlay: (w: WorkItem) => void }> = ({ onPlay }) => (
  <section id="work" className="relative py-28 md:py-36 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent">
    <div className="max-w-7xl mx-auto px-4 md:px-8">
      <SectionHead kicker="Behind the camera" title={<>Seventeen years of <span className="text-gold">shooting and cutting</span>.</>}
        text="Before I built editing systems, I was the editing system. Music videos, cyphers, podcasts, tutorials, endorsements and a TV pilot: shot, cut and graded by me." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        {WORK.map((w, i) => (
          <Reveal key={w.id} delay={(i % 4) * 0.08} className={i === 0 ? 'sm:col-span-2' : ''}>
            <motion.button whileHover={{ y: -6 }} onClick={() => onPlay(w)} className="group text-left w-full">
              <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-video bg-black">
                <img src={w.thumbnailUrl} alt={w.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="w-14 h-14 rounded-full bg-white/15 backdrop-blur-md border border-white/30 grid place-items-center text-white group-hover:bg-gold group-hover:text-ink group-hover:scale-110 transition-all"><Play className="w-6 h-6 fill-current ml-0.5" /></span>
                </span>
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-black/60 text-white/85 border border-white/10">{w.categoryLabel}</span>
              </div>
              <h3 className="mt-3 font-display font-bold text-white text-lg group-hover:text-gold transition-colors">{w.title}</h3>
              <p className="mt-1 text-sm text-white/55 leading-relaxed">{w.description}</p>
            </motion.button>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
