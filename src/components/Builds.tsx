import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Search, Shirt, Cloud, PenLine, Aperture, Mic2, LayoutGrid, Timer, Gauge, Bot, ArrowLeftRight, Camera, Sun, Boxes, ArrowUpRight, Heart } from 'lucide-react';
import { BUILDS, TOOLBOX, ME } from '../data/site';
import { Reveal, SectionHead } from './ui';

// VaultOS, illustrated: a search typed out, the matching moments light up
const VaultDemo: React.FC = () => {
  const q = 'a laugh by the window';
  const [n, setN] = useState(0);
  useEffect(() => { const t = setInterval(() => setN((x) => (x >= q.length + 14 ? 0 : x + 1)), 110); return () => clearInterval(t); }, []);
  const done = n >= q.length;
  const thumbs = ['/media/edit-bernard-3dstudio.jpg', '/media/3d-gallery.jpg', '/media/edit-bernard-liquidglass.jpg', '/media/3d-diorama.jpg', '/media/edit-claude-gallery.jpg', '/media/3d-blocks.jpg'];
  return (
    <div className="rounded-xl border border-white/10 bg-[#0b0b10] p-4">
      <div className="flex items-center gap-2 rounded-lg bg-white/[0.06] px-3 py-2.5 font-mono text-sm text-white">
        <Search className="w-4 h-4 text-gold" /><span>{q.slice(0, n)}</span><span className="w-[2px] h-4 bg-gold rec" />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {thumbs.map((t, i) => (
          <div key={t} className={`relative rounded-md overflow-hidden aspect-video transition-all duration-500 ${done && (i === 0 || i === 4) ? 'ring-2 ring-gold scale-[1.03]' : done ? 'opacity-35' : ''}`}>
            <img src={t} alt="" className="w-full h-full object-cover" loading="lazy" />
            {done && (i === 0 || i === 4) && <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-gold text-ink text-[10px] font-mono font-bold">{i === 0 ? '00:14' : '02:31'}</span>}
          </div>
        ))}
      </div>
      <p className="mt-3 text-[10px] font-mono text-white/35">Illustration of a search: VaultOS finds the moment, not just the file.</p>
    </div>
  );
};

const CARD_ICON: Record<string, React.ElementType> = { vaultos: Search, row3d: Shirt, cloud: Cloud, sign: PenLine };
const TOOL_ICONS = [Aperture, Mic2, LayoutGrid, Timer, Gauge, Bot, ArrowLeftRight, Camera, Sun, Boxes];
const LINKS: Record<string, [string, string]> = { cloud: ['https://videos.intrepidcloud.net', 'videos.intrepidcloud.net'], sign: [`${ME.socials.github}/sign-and-send`, 'Open source on GitHub'] };

export const Builds: React.FC = () => {
  const rest = BUILDS.filter((b) => !b.shot);
  return (
    <section id="builds" className="relative py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHead kicker="More things I built" title={<>Systems, apps and plugins, <span className="text-gold">all mine</span>.</>}
          text="Every tool here started as a problem on one of my own shoots. These are the short versions: what each one does, not how." />
        <div className="grid md:grid-cols-2 gap-5">
          {rest.map((b, i) => {
            const I = CARD_ICON[b.id] || Boxes;
            const link = LINKS[b.id];
            return (
              <Reveal key={b.id} delay={(i % 2) * 0.1}>
                <motion.div whileHover={{ y: -4 }} className={`h-full rounded-2xl border p-6 md:p-7 ${b.id === 'row3d' ? 'border-pink-300/25 bg-gradient-to-br from-pink-400/[0.08] to-transparent' : 'border-white/10 bg-white/[0.03]'}`}>
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl grid place-items-center bg-white/[0.06] text-gold"><I className="w-6 h-6" /></div>
                    {b.id === 'row3d' && <Heart className="w-5 h-5 text-pink-300 fill-pink-300/40" />}
                  </div>
                  <div className="mt-5 text-[11px] font-mono tracking-[0.25em] uppercase text-gold">{b.kicker}</div>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-white">{b.name}</h3>
                  <p className="mt-2 text-white/60 leading-relaxed">{b.text}</p>
                  {b.id === 'vaultos' && <div className="mt-5"><VaultDemo /></div>}
                  {b.id === 'row3d' && (
                    <div className="mt-5 h-40 rounded-xl border border-white/10 bg-[#0b0b10] grid place-items-center [perspective:600px] overflow-hidden">
                      <motion.div animate={{ rotateY: 360 }} transition={{ duration: 9, repeat: Infinity, ease: 'linear' }} className="[transform-style:preserve-3d]">
                        <Shirt className="w-20 h-20 text-pink-200" strokeWidth={1.2} />
                      </motion.div>
                    </div>
                  )}
                  {link && <a href={link[0]} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 text-sm text-gold hover:text-white">{link[1]} <ArrowUpRight className="w-4 h-4" /></a>}
                </motion.div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-20">
          <Reveal><h3 className="font-display text-2xl md:text-3xl font-bold text-white">The toolbox</h3></Reveal>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {TOOLBOX.map((t, i) => {
              const I = TOOL_ICONS[i % TOOL_ICONS.length];
              return (
                <Reveal key={t.name} delay={(i % 5) * 0.06}>
                  <motion.div whileHover={{ y: -4, borderColor: 'rgba(245,200,76,0.45)' }} className="h-full rounded-xl border border-white/10 bg-white/[0.025] p-4">
                    <I className="w-5 h-5 text-gold" />
                    <div className="mt-3 font-display font-bold text-white">{t.name}</div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-white/40 mt-0.5">{t.kind}</div>
                    <p className="mt-2 text-xs text-white/60 leading-relaxed">{t.text}</p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
