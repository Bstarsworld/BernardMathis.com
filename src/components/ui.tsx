import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

// fades and lifts into view once
export const Reveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string; y?: number }> = ({ children, delay = 0, className = '', y = 28 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

export const SectionHead: React.FC<{ kicker: string; title: React.ReactNode; text?: React.ReactNode; center?: boolean }> = ({ kicker, title, text, center }) => (
  <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''} mb-12 md:mb-16`}>
    <Reveal>
      <div className={`inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.3em] uppercase text-gold ${center ? 'justify-center' : ''}`}>
        <span className="h-px w-8 bg-gold/60" />{kicker}
      </div>
    </Reveal>
    <Reveal delay={0.08}>
      <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold leading-[1.02] tracking-tight text-white">{title}</h2>
    </Reveal>
    {text && <Reveal delay={0.16}><p className="mt-5 text-lg text-white/65 leading-relaxed">{text}</p></Reveal>}
  </div>
);

// a silent loop that only plays while on screen (dozens of videos stay light)
export const LoopVideo: React.FC<{ src: string; poster?: string; className?: string }> = ({ src, poster, className = '' }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const seen = useInView(ref, { margin: '120px' });
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (seen) v.play().catch(() => {}); else v.pause();
  }, [seen]);
  return <video ref={ref} className={className} src={src} poster={poster} muted loop playsInline preload="none" aria-hidden="true" />;
};

export const CountUp: React.FC<{ to: number; suffix?: string }> = ({ to, suffix = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const c = animate(0, to, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [seen, to]);
  return <span ref={ref}>{v.toLocaleString('en-US')}{suffix}</span>;
};

// full-screen picture viewer with arrows and Esc
export const Lightbox: React.FC<{ items: { src: string; t: string }[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }> = ({ items, index, onClose, onIndex }) => {
  useEffect(() => {
    if (index === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onIndex((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onIndex((index - 1 + items.length) % items.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', k);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', k); };
  }, [index, items.length, onClose, onIndex]);
  return (
    <AnimatePresence>
      {index !== null && (
        <motion.div className="fixed inset-0 z-[60] bg-black/92 backdrop-blur-xl flex items-center justify-center p-4 md:p-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.figure key={index} className="max-w-6xl w-full" initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.35 }} onClick={(e) => e.stopPropagation()}>
            <img src={items[index].src} alt={items[index].t} className="w-full max-h-[80vh] object-contain rounded-xl shadow-2xl" />
            <figcaption className="mt-4 text-center text-sm font-mono text-white/70">{items[index].t} · {index + 1}/{items.length}</figcaption>
          </motion.figure>
          <button aria-label="Previous" className="absolute left-3 md:left-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white" onClick={(e) => { e.stopPropagation(); onIndex((index - 1 + items.length) % items.length); }}><ChevronLeft /></button>
          <button aria-label="Next" className="absolute right-3 md:right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white" onClick={(e) => { e.stopPropagation(); onIndex((index + 1) % items.length); }}><ChevronRight /></button>
          <button aria-label="Close" className="absolute top-4 right-4 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white" onClick={onClose}><X /></button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// a browser window frame around a screenshot
export const BrowserFrame: React.FC<{ src: string; alt: string; onClick?: () => void; className?: string }> = ({ src, alt, onClick, className = '' }) => (
  <div className={`rounded-xl overflow-hidden border border-white/10 bg-[#0d0d12] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] ${onClick ? 'cursor-zoom-in' : ''} ${className}`} onClick={onClick}>
    <div className="flex items-center gap-1.5 px-3 py-2 bg-white/[0.04] border-b border-white/5">
      <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" /><span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" /><span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
    </div>
    <img src={src} alt={alt} loading="lazy" className="w-full block transition-transform duration-700 hover:scale-[1.02]" />
  </div>
);

// a phone with a vertical video in it
export const Phone: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`relative rounded-[2.2rem] p-[7px] bg-gradient-to-b from-[#2a2a33] to-[#111116] shadow-[0_40px_90px_-25px_rgba(0,0,0,0.9)] ring-1 ring-white/10 ${className}`}>
    <div className="relative rounded-[1.8rem] overflow-hidden bg-black aspect-[9/16]">{children}</div>
    <div className="absolute top-[13px] left-1/2 -translate-x-1/2 w-16 h-[18px] rounded-full bg-black/90" />
  </div>
);
