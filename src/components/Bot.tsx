import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useMotionValueEvent, useMotionValue, AnimatePresence } from 'motion/react';

// Intrepid Bot: the mascot and logo of Intrepid Media Giant, a robot videographer in real 3D (Google's <model-viewer>,
// loaded once, only when a bot is about to be seen).
const MV = 'https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js';
let loading: Promise<void> | null = null;
export const loadViewer = () => (loading ??= new Promise<void>((res) => {
  if (customElements.get('model-viewer')) return res();
  const s = document.createElement('script'); s.type = 'module'; s.src = MV; s.onload = () => res(); s.onerror = () => res();
  document.head.appendChild(s);
}));
const SRC = '/models/intrepid-bot.glb', POSTER = '/models/intrepid-bot.jpg';
// which way he looks (camera-orbit): 0deg = walking right, 180deg = walking left, 90deg = facing you
const FACE = { right: '0deg 82deg 105%', left: '180deg 82deg 105%', you: '75deg 80deg 105%' };

// the big one: drag to spin
export const IntrepidBot: React.FC<{ className?: string }> = ({ className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: '500px' });
  const [ready, setReady] = useState(false);
  useEffect(() => { if (near) loadViewer().then(() => setReady(true)); }, [near]);
  return (
    <div ref={ref} className={`relative ${className}`}>
      <div className="absolute inset-[14%] rounded-full bg-gold/20 blur-3xl pointer-events-none" />
      {ready
        ? React.createElement('model-viewer', {
            src: SRC, poster: POSTER, alt: 'Intrepid Bot, the Intrepid Media Giant mascot: a robot videographer in 3D',
            'camera-controls': true, 'auto-rotate': true, 'rotation-per-second': '22deg', 'auto-rotate-delay': '1500',
            'interaction-prompt': 'none', 'disable-zoom': true, 'shadow-intensity': '1.2', exposure: '1.08',
            'camera-orbit': '40deg 80deg auto', style: { width: '100%', height: '100%', background: 'transparent', '--poster-color': 'transparent' },
          })
        : <img src={POSTER} alt="Intrepid Bot" className="w-full h-full object-contain" />}
      <div className="absolute bottom-1 inset-x-0 text-center text-[11px] font-mono tracking-[0.25em] uppercase text-white/45 pointer-events-none">Drag to spin</div>
    </div>
  );
};

// the little one: walks along the bottom of the screen as you scroll, turns to face where he's going, bobs as he walks,
// and turns to look at you when you stop. Out of the way while the big bot is on screen.
export const WalkingBot: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const x = useMotionValue(0);
  const mv = useRef<HTMLElement | null>(null);
  const [ready, setReady] = useState(false);
  const [show, setShow] = useState(false);
  const [walking, setWalking] = useState(false);
  const [hello, setHello] = useState(false);
  const [face, setFace] = useState<keyof typeof FACE>('you');
  const last = useRef(0), idle = useRef<number | undefined>(undefined), greeted = useRef(false);

  useEffect(() => { loadViewer().then(() => setReady(true)); }, []);
  // where he is: back and forth across the screen, about four laps over the whole page
  const place = (p: number) => {
    const w = window.innerWidth, size = w < 640 ? 84 : 120, m = w < 640 ? 8 : 24;
    return m + (w - size - 2 * m) * (0.5 - 0.5 * Math.cos(p * Math.PI * 8));
  };
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const nx = place(p);
    const big = document.getElementById('company')?.getBoundingClientRect();
    const bigOnScreen = !!big && big.top < window.innerHeight * 0.8 && big.bottom > window.innerHeight * 0.2;
    setShow(p > 0.03 && !bigOnScreen);
    if (Math.abs(nx - last.current) > 0.5) setFace(nx > last.current ? 'right' : 'left');
    last.current = nx; x.set(nx);
    setWalking(true); setHello(false);
    window.clearTimeout(idle.current);
    idle.current = window.setTimeout(() => {
      setWalking(false); setFace('you');
      if (!greeted.current) { greeted.current = true; setHello(true); window.setTimeout(() => setHello(false), 3200); }
    }, 450);
  });
  useEffect(() => { mv.current?.setAttribute('camera-orbit', FACE[face]); }, [face, ready]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div className="fixed bottom-2 left-0 z-40 pointer-events-none w-[84px] h-[110px] sm:w-[120px] sm:h-[156px]" style={{ x }}
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }} transition={{ duration: 0.35 }} aria-hidden="true">
          <AnimatePresence>
            {hello && (
              <motion.div initial={{ opacity: 0, y: 6, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6 }}
                className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1.5 rounded-full bg-gold text-ink text-xs font-bold shadow-lg">
                Hi! I'm Intrepid Bot.
              </motion.div>
            )}
          </AnimatePresence>
          <div className={`w-full h-full ${walking ? 'bot-walk' : ''}`}>
            {ready
              ? React.createElement('model-viewer', {
                  ref: (el: HTMLElement | null) => { mv.current = el; if (el) el.setAttribute('camera-orbit', FACE[face]); },
                  src: SRC, alt: '', 'interaction-prompt': 'none', 'disable-zoom': true, 'disable-pan': true, 'interpolation-decay': '90',
                  'shadow-intensity': '0.8', exposure: '1.05', loading: 'eager',
                  style: { width: '100%', height: '100%', background: 'transparent', '--poster-color': 'transparent' },
                })
              : <img src={POSTER} alt="Intrepid Bot, a robot videographer mascot" className="w-full h-full object-contain" />}
          </div>
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-2/3 h-2 rounded-full bg-black/50 blur-sm" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
