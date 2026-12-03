import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';

// Intrepid Bot, in real 3D (drag to spin). Google's <model-viewer> loads only when the bot is about to come on screen.
const MV = 'https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js';
let loading: Promise<void> | null = null;
const loadViewer = () => (loading ??= new Promise<void>((res) => {
  if (customElements.get('model-viewer')) return res();
  const s = document.createElement('script'); s.type = 'module'; s.src = MV; s.onload = () => res(); s.onerror = () => res();
  document.head.appendChild(s);
}));

export const IntrepidBot: React.FC<{ className?: string }> = ({ className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: '400px' });
  const [ready, setReady] = useState(false);
  useEffect(() => { if (near) loadViewer().then(() => setReady(true)); }, [near]);
  return (
    <div ref={ref} className={`relative ${className}`}>
      <div className="absolute inset-[12%] rounded-full bg-gold/15 blur-3xl pointer-events-none" />
      {ready
        ? React.createElement('model-viewer', {
            src: '/models/intrepid-bot.glb', poster: '/models/intrepid-bot.jpg', alt: 'Intrepid Bot, a robot videographer, in 3D',
            'camera-controls': true, 'auto-rotate': true, 'rotation-per-second': '24deg', 'auto-rotate-delay': '0',
            'interaction-prompt': 'none', 'disable-zoom': true, 'shadow-intensity': '1.1', exposure: '1.05',
            'camera-orbit': '35deg 80deg auto', style: { width: '100%', height: '100%', background: 'transparent', '--poster-color': 'transparent' },
          })
        : <img src="/models/intrepid-bot.jpg" alt="Intrepid Bot" className="w-full h-full object-contain" />}
      <div className="absolute bottom-2 inset-x-0 text-center text-[11px] font-mono tracking-[0.25em] uppercase text-white/45 pointer-events-none">Intrepid Bot · drag to spin</div>
    </div>
  );
};
