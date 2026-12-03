import React from 'react';
import { CLIENTS } from '../data/site';
import { Reveal } from './ui';

// "Worked with": the real logos in full colour on clean white tiles, sliding past forever (pauses on hover)
const Item: React.FC<{ c: { name: string; logo?: string; dark?: boolean } }> = ({ c }) => (
  <div className="shrink-0 px-2.5 md:px-3" title={c.name}>
    <div className={`w-44 md:w-52 h-24 md:h-28 rounded-2xl grid place-items-center px-5 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.6)] transition-transform duration-300 hover:-translate-y-1 ${c.dark ? 'bg-[#15151b] ring-1 ring-white/15' : 'bg-white'}`}>
      {c.logo
        ? <img src={c.logo} alt={c.name} className="max-h-14 md:max-h-16 max-w-full w-auto object-contain" loading="lazy" />
        : <span className="font-display font-extrabold text-lg md:text-xl tracking-tight text-[#111] text-center leading-tight">{c.name}</span>}
    </div>
  </div>
);

export const Clients: React.FC = () => (
  <section id="clients" className="relative py-16 border-y border-white/5 bg-white/[0.015]">
    <Reveal><p className="text-center text-[11px] font-mono tracking-[0.35em] uppercase text-white/50 mb-8">Worked with</p></Reveal>
    <div className="marquee overflow-hidden">
      <div className="marquee-track py-2">
        {[...CLIENTS, ...CLIENTS].map((c, i) => <Item key={i} c={c} />)}
      </div>
    </div>
  </section>
);
