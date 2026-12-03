import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { ME } from '../data/site';

// "Hire me" opens an email to the business inbox
const HIRE = `mailto:${ME.email}?subject=${encodeURIComponent('Project inquiry')}`;

const LINKS = [['studio', 'The Studio'], ['content101', 'Content 101'], ['previs', 'PreVis'], ['vaultos', 'VaultOS'], ['switchdeck', 'SwitchDeck'], ['ro3d', 'Ro 3D'], ['company', 'Company'], ['story', 'Story']];

export const Nav: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => { const f = () => setSolid(window.scrollY > 40); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  const go = (id: string) => { setOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${solid ? 'bg-[#07070a]/80 backdrop-blur-xl border-b border-white/5' : ''}`}>
      <motion.div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold origin-left" style={{ scaleX: bar }} />
      <nav className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2.5 group" aria-label="Back to top">
          <span className="grid place-items-center w-9 h-9 rounded-lg bg-gold text-ink font-display font-extrabold text-sm group-hover:rotate-6 transition-transform">B★</span>
          <span className="font-display font-bold tracking-[0.2em] text-white text-sm">BSTAR</span>
        </button>
        <div className="hidden lg:flex items-center gap-0.5">
          {LINKS.map(([id, t]) => <button key={id} onClick={() => go(id)} className="px-2.5 py-2 text-[13px] text-white/70 hover:text-white transition-colors">{t}</button>)}
          <a href={HIRE} className="ml-3 px-4 py-2 rounded-full bg-gold text-ink text-sm font-bold hover:bg-white transition-colors">Hire me</a>
        </div>
        <button className="lg:hidden p-2 text-white" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </nav>
      {open && (
        <div className="lg:hidden px-4 pb-4 bg-[#07070a]/95 backdrop-blur-xl border-b border-white/5 flex flex-col">
          {[...LINKS, ['contact', 'Contact']].map(([id, t]) => <button key={id} onClick={() => go(id)} className="py-3 text-left text-white/80 border-b border-white/5">{t}</button>)}
          <a href={HIRE} className="mt-4 py-3 rounded-full bg-gold text-ink text-center font-bold">Hire me</a>
        </div>
      )}
    </header>
  );
};
