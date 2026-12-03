/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { WORK } from './data/site';
import { WorkItem } from './types';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Clients } from './components/Clients';
import { Studio } from './components/Studio';
import { Edits } from './components/Edits';
import { Content101 } from './components/Content101';
import { ProductSection, MoreBuilds } from './components/Builds';
import { Work } from './components/Work';
import { Company } from './components/Company';
import { Story } from './components/Story';
import { Contact } from './components/Contact';
import { VideoModal } from './components/VideoModal';
import { WalkingBot } from './components/Bot';

export default function App() {
  const [active, setActive] = useState<WorkItem | null>(null);
  return (
    <div className="grain relative min-h-screen bg-ink text-white font-sans overflow-x-clip">
      <Nav />
      <main>
        <Hero />
        <Clients />
        <Studio />
        <Edits />
        <Content101 />
        <ProductSection id="previs" n={1} />
        <ProductSection id="vaultos" n={2} flip />
        <ProductSection id="switchdeck" n={3} />
        <ProductSection id="ro3d" n={4} flip />
        <MoreBuilds />
        <Work onPlay={setActive} />
        <Company />
        <Story />
        <Contact />
      </main>
      <WalkingBot />
      <VideoModal item={active} items={WORK} onClose={() => setActive(null)} onSelect={setActive} />
    </div>
  );
}
