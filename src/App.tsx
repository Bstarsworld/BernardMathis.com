/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { WORK, SHOW_VIDEOS } from './data/site';
import { WorkItem } from './types';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Clients } from './components/Clients';
import { Studio } from './components/Studio';
import { Edits } from './components/Edits';
import { Content101 } from './components/Content101';
import { Builds } from './components/Builds';
import { Shows } from './components/Shows';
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
        <Story />
        <Studio />
        <Edits />
        <Content101 />
        <Builds />
        <Company />
        <Shows onPlay={setActive} />
        <Work onPlay={setActive} />
        <Contact />
      </main>
      <WalkingBot />
      <VideoModal item={active} items={[...WORK, ...SHOW_VIDEOS]} onClose={() => setActive(null)} onSelect={setActive} />
    </div>
  );
}
