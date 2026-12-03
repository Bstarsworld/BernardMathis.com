import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Linkedin, Instagram, Github, Film, ArrowUpRight } from 'lucide-react';
import { ME } from '../data/site';
import { Reveal } from './ui';
import { IntrepidBot } from './Bot';

export const Contact: React.FC = () => (
  <section id="contact" className="relative py-28 md:py-36 overflow-hidden">
    <div className="aurora opacity-40" />
    <div className="relative max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-[1.2fr_1fr] gap-10 items-center">
      <div className="text-center lg:text-left">
        <Reveal><div className="text-[11px] font-mono tracking-[0.35em] uppercase text-gold">Contact</div></Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-5 font-display font-extrabold text-5xl md:text-7xl leading-[0.95] tracking-tight text-white">Let's make<br /><span className="text-shine">something big.</span></h2>
        </Reveal>
        <Reveal delay={0.16}><p className="mt-6 text-lg text-white/65 max-w-xl mx-auto lg:mx-0">A shoot, an edit, or a video system that runs itself. I'd love to hear about it.</p></Reveal>
        <Reveal delay={0.24}>
          <div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-3">
            <motion.a whileHover={{ scale: 1.04 }} href={`mailto:${ME.email}`} className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-gold text-ink font-bold"><Mail className="w-5 h-5" /> {ME.email}</motion.a>
            <motion.a whileHover={{ scale: 1.04 }} href={`tel:${ME.phone.replace(/[^+\d]/g, '')}`} className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/15 text-white hover:bg-white/5"><Phone className="w-5 h-5" /> {ME.phone}</motion.a>
          </div>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-10 flex justify-center lg:justify-start gap-3">
            {[[ME.socials.linkedin, Linkedin, 'LinkedIn'], [ME.socials.instagram, Instagram, 'Instagram'], [ME.socials.imdb, Film, 'IMDb'], [ME.socials.github, Github, 'GitHub']].map(([href, I, label]) => {
              const Icon = I as React.ElementType;
              return <a key={label as string} href={href as string} target="_blank" rel="noopener noreferrer" aria-label={label as string} className="w-12 h-12 rounded-full grid place-items-center border border-white/10 text-white/70 hover:text-ink hover:bg-gold hover:border-gold transition-colors"><Icon className="w-5 h-5" /></a>;
            })}
          </div>
        </Reveal>
      </div>
      <Reveal delay={0.1}><IntrepidBot className="h-[420px] md:h-[560px] w-full" /></Reveal>
    </div>
    <footer className="relative mt-20 border-t border-white/5 pt-8 max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row gap-3 justify-between text-xs font-mono text-white/40">
      <span>© {new Date().getFullYear()} {ME.name} · {ME.company}</span>
      <a href="https://intrepidcloud.net" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-gold">Intrepid Cloud <ArrowUpRight className="w-3 h-3" /></a>
    </footer>
  </section>
);
