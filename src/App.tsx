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
import { Builds } from './components/Builds';
import { Work } from './components/Work';
import { Story } from './components/Story';
import { Contact } from './components/Contact';
import { VideoModal } from './components/VideoModal';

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
        <Builds />
        <Work onPlay={setActive} />
        <Story />
        <Contact />
      </main>
      <VideoModal item={active} items={WORK} onClose={() => setActive(null)} onSelect={setActive} />
    </div>
  );
}
