import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import { EDITS } from '../data/site';
import { Reveal, SectionHead, Phone } from './ui';

const EditPhone: React.FC<{ e: typeof EDITS[number] }> = ({ e }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  const start = () => {
    // only one plays at a time
    document.querySelectorAll<HTMLVideoElement>('video[data-edit]').forEach((v) => { if (v !== ref.current) v.pause(); });
    setOn(true);
    requestAnimationFrame(() => ref.current?.play().catch(() => {}));
  };
  return (
    <div>
      <Phone>
        <video ref={ref} data-edit src={`/media/${e.id}.mp4`} poster={`/media/${e.id}.jpg`} preload="none" playsInline controls={on} className="w-full h-full object-cover" />
        {!on && (
          <button onClick={start} className="absolute inset-0 grid place-items-center bg-black/25 hover:bg-black/10 transition-colors group" aria-label={`Play ${e.title}`}>
            <span className="w-16 h-16 rounded-full bg-gold text-ink grid place-items-center shadow-[0_0_0_10px_rgba(245,200,76,0.18)] group-hover:scale-110 transition-transform"><Play className="w-7 h-7 fill-current ml-1" /></span>
          </button>
        )}
      </Phone>
      <div className="mt-5">
        <div className="text-[11px] font-mono tracking-[0.25em] uppercase text-gold">{e.style}</div>
        <h3 className="mt-1.5 font-display text-xl font-bold text-white">{e.title}</h3>
        <p className="mt-1.5 text-sm text-white/60 leading-relaxed">{e.note}</p>
      </div>
    </div>
  );
};

export const Edits: React.FC = () => (
  <section id="edits" className="relative py-28 md:py-36 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent">
    <div className="max-w-7xl mx-auto px-4 md:px-8">
      <SectionHead kicker="Finished edits" center title={<>Raw take in. <span className="text-gold">This</span> out.</>}
        text="Real videos my system edited end to end: every caption, cut, 3D shot, logo and sound. Tap one to watch it with sound." />
      <div className="flex flex-wrap justify-center gap-10 md:gap-14 max-w-5xl mx-auto">
        {EDITS.map((e, i) => (
          <Reveal key={e.id} delay={(i % 3) * 0.12} className="w-full sm:w-[calc((100%-5rem)/3)] md:w-[calc((100%-7rem)/3)]">
            <motion.div whileHover={{ y: -8 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }}><EditPhone e={e} /></motion.div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
