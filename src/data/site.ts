import { WorkItem } from '../types';

export const ME = {
  name: 'Bernard Mathis',
  alias: 'Bstar',
  headline: 'Videographer · Editor · Video Systems Developer',
  location: 'Los Angeles Area, CA',
  company: 'Intrepid Media Giant, LLC',
  email: 'info@intrepidmediagiant.com',
  phone: '+1-352-434-2445',
  photo: '/photos/bernard.jpg',
  family: '/photos/family.jpg',
  socials: {
    linkedin: 'https://www.linkedin.com/in/bstarsworld/',
    imdb: 'https://www.imdb.com/name/nm13919806/',
    instagram: 'https://www.instagram.com/bstarsworld',
    github: 'https://github.com/Bstarsworld',
  },
};

// Companies and brands Bernard has worked with (logos in /public/logos; no logo = a typeset wordmark;
// dark = a light logo, shown on a dark tile)
export const CLIENTS: { name: string; logo?: string; dark?: boolean }[] = [
  { name: 'Warner Music Group', logo: '/logos/warner-music-group.png' },
  { name: 'Vevo', logo: '/logos/vevo.png' },
  { name: 'NBA', logo: '/logos/nba.svg' },
  { name: 'Wolff Audio', logo: '/logos/wolff-audio.png', dark: true },
  { name: 'BET Jams', logo: '/logos/bet.jpg' },
  { name: 'Music Choice', logo: '/logos/music-choice.png' },
  { name: 'Pressers Radio', logo: '/logos/pressers.png', dark: true },
  { name: 'Cloud Microphones', logo: '/logos/cloud-microphones.png' },
  { name: 'Sunset Sound', logo: '/logos/sunset-sound.png' },
  { name: 'MelodyStudio', logo: '/logos/melody-studio.png', dark: true },
  { name: 'Beeble AI', logo: '/logos/beeble.svg' },
  { name: 'Living Your Life Without Limits', logo: '/logos/lylwl-white.png', dark: true },
  { name: 'One Twenty Property Care', logo: '/logos/one-twenty.png' },
  { name: 'Déjà Vu Showgirls', logo: '/logos/deja-vu.png' },
];

// The Studio's 3D animation templates (silent loops in /public/media)
export const LOOPS = [
  { id: '3d-diorama', title: 'Tiny Diorama', note: 'A miniature world acts out a service in steps.' },
  { id: '3d-blocks', title: 'Toy Blocks', note: 'Any numbers said become towers that drop in with weight.' },
  { id: '3d-gallery', title: 'Museum Gallery', note: 'A list or timeline, one lit exhibit per point.' },
  { id: '3d-exploded', title: 'Exploded View', note: 'A house comes apart into the systems named.' },
  { id: '3d-voxel-house', title: 'Voxel Build', note: 'A cube model builds itself in stages, word by word.' },
  { id: '3d-butterfly', title: 'Any-Subject Voxel', note: 'Egg → larva → wings: whatever the speaker is talking about.' },
  { id: '3d-stack', title: 'Layer Stack', note: 'Anything taken apart into its layers, each labelled.' },
  { id: '3d-posters', title: 'Icon Posters', note: '2,400 subjects drawn as screen-print posters.' },
  { id: '3d-brands', title: 'Brand Wall', note: 'Real logos of the companies named, on the word.' },
];

// Finished edits made by the Studio (vertical, with sound)
export const EDITS = [
  { id: 'edit-bernard-3dstudio', title: 'One Twenty Property Care', style: '3D Studio', note: 'A diorama visit and a voxel house that builds itself over "prevent, protect, preserve."' },
  { id: 'edit-bernard-liquidglass', title: 'One Twenty Property Care', style: 'Liquid Glass', note: 'Frosted-glass cards, kinetic titles and the same 3D cutaways in a calmer look.' },
  { id: 'edit-claude-gallery', title: 'Edit Videos With Claude', style: '3D Studio · AI avatar', note: 'Written, voiced and edited start to finish by the system: a museum of the steps.' },
  { id: 'edit-claude-kinetic', title: 'Edit Videos With Claude', style: 'Kinetic Typography · AI avatar', note: 'The words become the picture: huge type that slams, whips, types itself and counts up on the beat, with the presenter cutting in for the big lines.' },
  { id: 'edit-claude-kinetic-headless', title: 'Edit Videos With Claude', style: 'Kinetic Typography · Voice only', note: 'No presenter on screen at all. Just the voice, every phrase acted out in moving type, icons and light, in any brand colours.' },
];

export const STUDIO_STEPS = [
  { k: 'Footage, or none', d: 'A raw take you filmed, or an AI avatar if you would rather not film at all.' },
  { k: 'Every word heard', d: 'It hears the whole take and catches every word, spelled exactly right.' },
  { k: 'A storyboard', d: 'Every line gets a visual that matches exactly what is being said.' },
  { k: 'Custom 3D & motion', d: '3D animation made for that video alone, plus motion graphics and sound design.' },
  { k: 'Finished & ready', d: 'A polished, captioned edit, ready to post anywhere.' },
];

export const STUDIO_STATS = [
  { n: 9, suffix: '', label: '3D animation looks' },
  { n: 2400, suffix: '+', label: 'subjects it can draw' },
  { n: 5800, suffix: '+', label: 'brand logos it knows' },
];

// Content 101: screenshots in /public/shots. The one app the site links to, because it is open for sign-ups.
export const C101 = {
  url: 'https://content101.app',
  shots: [
    { src: '/shots/c101-landing.jpg', t: 'The landing page' },
    { src: '/shots/c101-director-before-after.jpg', t: 'Director: the storyboard, then the finished video' },
    { src: '/shots/c101-portal.jpg', t: 'The Student Portal' },
    { src: '/shots/c101-relight.jpg', t: 'Relight' },
    { src: '/shots/c101-coach.jpg', t: 'Camera Coach' },
  ],
};

// The Studio's own screens (shown in The Studio section)
export const STUDIO_SCREENS = [
  {
    id: 'mission',
    name: 'Mission Control',
    kicker: 'Live operations console',
    text: 'The cockpit of the Studio: live GPU, CPU, memory, storage and network gauges, every job in the queue, and a flight recorder that catches every error in full so nothing breaks silently.',
    shot: '/shots/studio-mission.jpg',
  },
  {
    id: 'moneyprinter',
    name: 'Money Printer AI',
    kicker: 'Videos without a camera',
    text: 'Make videos with AI: your AI avatar presents a script generated for you, and out comes a finished, polished edit. Nothing to film and nothing to edit. You do not have to do a thing.',
    shot: '/shots/studio-money-printer.jpg',
  },
];

// no links: visitors read about each app and see the pictures, they never open the apps themselves
export type Build = { id: string; name: string; kicker: string; text: string; points?: string[]; shots?: { src: string; t: string }[] };

// The bigger systems Bernard built (the ones with screenshots get a full feature row)
export const BUILDS: Build[] = [
  {
    id: 'ro3d',
    name: 'Ro 3D',
    kicker: 'A private garment studio, built for my wife',
    text: 'My wife is in fashion design school, so I built her a studio of her own. She drafts a pattern on the cutting table, sews the pieces together, watches the cloth fall on a 3D body with her measurements, turns it into an AI-rendered photograph, then prints a tech pack a sample room can actually sew from.',
    points: ['Pattern drafting in centimetres', 'Sewing, buttons, zippers, collars', 'Live 3D drape on a mannequin', 'AI render and print-ready tech pack'],
    shots: [{ src: '/shots/ro3d-home.jpg', t: 'Ro 3D: Draft. Drape. Dress.' }, { src: '/shots/ro3d-studio.jpg', t: 'Ro 3D: the pattern table and 3D fitting' }],
  },
  {
    id: 'vaultos',
    name: 'VaultOS',
    kicker: 'Search terabytes of footage like Google',
    text: 'A private search engine for a whole video library across every drive. Type "beach" or a line someone said, and it finds the exact clips with a match score, tags what is in every shot, and keeps indexing new footage as it lands. It runs entirely on my own hardware and never touches the originals.',
    points: ['Search by what a shot looks like', 'Closest-match scoring across drives', 'Every object in every shot, tagged', 'Live storage and device health'],
    shots: [{ src: '/shots/vaultos-search.jpg', t: 'VaultOS: searching "beach" across every drive' }],
  },
  {
    id: 'previs',
    name: 'PreVis Studio',
    kicker: 'Virtual production on a laptop',
    text: 'A portable, fully offline previs and virtual-production studio for the Mac. Build a 3D set, key live green screen straight from capture cards, match the real lens and camera height, switch cameras like an ATEM with ISO recording, and hand DaVinci Resolve clean plates and edit points.',
    points: ['3D sets with props and talent', 'Live chroma key from capture cards', 'Multiview switching and ISO record', 'Auto floor and camera calibration'],
    shots: [
      { src: '/shots/previs-subway.jpg', t: 'PreVis Studio: live talent keyed into a subway set' },
      { src: '/shots/previs-multicam.jpg', t: 'PreVis Studio: four camera angles of the same set' },
      { src: '/shots/previs-switcher.jpg', t: 'PreVis Studio: multiview switching with ISO REC' },
      { src: '/shots/previs-world.jpg', t: 'PreVis Studio: the world view' },
      { src: '/shots/previs-set.jpg', t: 'PreVis Studio: a 3D set, ready for talent' },
      { src: '/shots/previs-glass.jpg', t: 'PreVis Studio: shooting through the glass' },
    ],
  },
  {
    id: 'switchdeck',
    name: 'SwitchDeck',
    kicker: 'A virtual podcast switcher',
    text: 'Record a podcast on two or three cameras and cut it live, or let Autopilot cut the show for you. SwitchDeck remembers every cut, syncs every camera file and hands DaVinci Resolve a finished multicam edit to fine-tune.',
    points: ['Live switching on keys 1 to 6', 'Autopilot cuts the show for you', 'Syncs every camera file automatically', 'Writes the edit for DaVinci Resolve'],
    shots: [
      { src: '/shots/switchdeck-live.jpg', t: 'SwitchDeck: switching live' },
      { src: '/shots/switchdeck-timeline.jpg', t: 'SwitchDeck: every cut on the timeline' },
      { src: '/shots/switchdeck-cuts.jpg', t: 'SwitchDeck: the cut log' },
    ],
  },
  {
    id: 'cloud',
    name: 'Intrepid Cloud',
    kicker: 'A filmmaker\'s own cloud',
    text: 'Self-hosted media infrastructure I run: footage ingest with automatic proxies, private storage, client delivery and an AI filmmaking course.',
  },
  {
    id: 'sign',
    name: 'Sign and Send',
    kicker: 'Paperwork, signed',
    text: 'Send releases and contracts, collect signatures in the browser and keep the signed copy. Dozens of ready templates, built into Content 101.',
  },
];

// Intrepid Media Giant, LLC and its mascot, Intrepid Bot
export const COMPANY = {
  name: 'Intrepid Media Giant, LLC',
  since: 'Incorporated at the end of 2019',
  text: [
    'At the end of 2019 I made it official and incorporated my own production company, Intrepid Media Giant, LLC.',
    'It is the home of everything on this page: music videos and cyphers, podcasts, brand endorsements, virtual production, the Studio and Content 101, and Intrepid Cloud, the infrastructure that delivers it all.',
  ],
  bts: [
    { src: '/photos/bts-pressers-stage.jpg', t: 'The Pressers Draft shoot on the green screen stage' },
    { src: '/photos/bts-vp-stage.jpg', t: 'A virtual production stage: green screen cyc, lighting grid and the live feed' },
    { src: '/photos/bts-multiview.jpg', t: 'Multiview switching with ISO recording' },
    { src: '/photos/bts-namm.jpg', t: 'Working the NAMM Show' },
    { src: '/photos/bts-interview.jpg', t: 'An interview shoot on location' },
    { src: '/photos/bts-monitor.jpg', t: 'The keyed shot, live on the monitor' },
    { src: '/photos/bts-edit-suite.jpg', t: 'In the edit suite' },
  ],
  points: ['Music videos & cyphers', 'Podcasts & interviews', 'Brand endorsements', 'Virtual production', 'AI video systems', 'Client delivery & cloud'],
};

// Smaller tools and plugins (no internals, just what they do)
export const TOOLBOX = [
  { name: 'LensLook', kind: 'DaVinci Resolve plugin', text: 'Vintage lens character: halation, bloom, glare, vignette and chromatic aberration, with 8 presets.' },
  { name: 'AutoPod Pro', kind: 'Resolve tool', text: 'A free multicam podcast auto-editor that cuts to whoever is talking.' },
  { name: 'SafeZonesPro', kind: 'Framing overlays', text: 'Exact safe zones for TikTok, Reels, Shorts and LinkedIn so nothing hides under the UI.' },
  { name: 'TimeshiftPro', kind: 'Look effect', text: 'A shutter-desync look for stylized motion cadence.' },
  { name: 'FC_GH6', kind: 'Exposure LUT', text: 'A false-color LUT for the Lumix GH6, checked against the manual: 18% gray at 42 IRE.' },
  { name: 'Vega', kind: 'Local AI assistant', text: 'An AI editing assistant that works alongside DaVinci Resolve, offline and private.' },
  { name: 'INTERCHANGE', kind: 'Browser app', text: 'Converts recording sessions between digital audio workstations, right in the browser.' },
  { name: 'Camera Coach', kind: 'Content 101', text: 'Points a camera at you and coaches framing, light and exposure in real time.' },
  { name: 'Relight', kind: 'Content 101', text: 'Re-lights a finished shot with new key lights and moods after it was filmed.' },
];

// Filmmaking work (YouTube)
export const WORK: WorkItem[] = [
  { id: 'greenscreen', title: 'Green Screen Production Tutorial', category: 'explainers-shorts', categoryLabel: 'Tutorial · Content 101', description: 'Watch a plain green screen turn into a news studio: lighting the screen, pulling a clean key and building the set around it.', detailedNote: 'Content 101, Episode 2.', videoId: '26jqBzR2NXs', videoType: 'regular', tags: ['Green screen', 'Tutorial'], software: ['Panasonic GH6', 'DaVinci Resolve Studio'], thumbnailUrl: 'https://i.ytimg.com/vi/26jqBzR2NXs/hqdefault.jpg', featured: true },
  { id: 'cypher', title: 'The Presser\'s Rookie Class Cypher', category: 'music-videos', categoryLabel: 'Music video · Cypher', description: 'A cypher with independent artists: stylized lighting and multi-angle performance coverage.', videoId: 'lwpFjt9YLD8', videoType: 'regular', tags: ['Cypher', 'Performance'], software: ['Panasonic GH6', 'DaVinci Resolve Studio'], thumbnailUrl: 'https://i.ytimg.com/vi/lwpFjt9YLD8/hqdefault.jpg', featured: true },
  { id: 'childish', title: 'Childish — Music Video', category: 'music-videos', categoryLabel: 'Music video', description: 'Bstar x Hi_Fii, filmed on location and graded in DaVinci Resolve Studio.', videoId: 'kztjddN3YKk', videoType: 'regular', tags: ['Music video'], software: ['Panasonic GH6', 'DaVinci Resolve Studio'], thumbnailUrl: 'https://i.ytimg.com/vi/kztjddN3YKk/hqdefault.jpg' },
  { id: 'sour', title: 'The Sour Truth', category: 'podcasts-series', categoryLabel: 'Interview podcast', description: 'An interview podcast with independent music artists that pushes for honest answers.', detailedNote: 'Hosted and produced by Bstar.', videoId: 'cwJEbC3WOhI', videoType: 'regular', tags: ['Podcast'], software: ['Panasonic GH6', 'DaVinci Resolve Studio'], thumbnailUrl: 'https://i.ytimg.com/vi/cwJEbC3WOhI/hqdefault.jpg' },
  { id: 'pilot', title: 'How To Survive in LA', category: 'podcasts-series', categoryLabel: 'TV pilot · in development', description: 'An original television pilot in development.', videoId: 'ZlmQNDF6uB4', videoType: 'regular', tags: ['TV pilot'], software: ['Panasonic GH6', 'DaVinci Resolve Studio'], thumbnailUrl: 'https://i.ytimg.com/vi/ZlmQNDF6uB4/hqdefault.jpg' },
  { id: 'clone', title: '"Tiny Clone" Skit', category: 'explainers-shorts', categoryLabel: 'VFX skit', description: 'A comedy sketch built on multi-pass compositing, rotoscoping and tight audio timing.', videoId: 'rvtSQ1Iz4yo', videoType: 'regular', tags: ['Compositing'], software: ['DaVinci Resolve Studio'], thumbnailUrl: 'https://i.ytimg.com/vi/rvtSQ1Iz4yo/hqdefault.jpg' },
  { id: 'beeble', title: 'Beeble AI — Video Endorsement', category: 'explainers-shorts', categoryLabel: 'Video endorsement', description: 'An endorsement I produced for Beeble AI, showing their AI video relighting tool in a real edit.', detailedNote: 'Produced by Intrepid Media Giant for Beeble AI.', videoId: '2NrwKyWEUqs', videoType: 'regular', tags: ['Endorsement', 'AI'], software: ['DaVinci Resolve Studio'], thumbnailUrl: 'https://i.ytimg.com/vi/2NrwKyWEUqs/hqdefault.jpg' },
];

// The story so far (from Bernard's resume; nothing about his current employer)
export const STORY = [
  { when: 'Age 15', title: 'First camera', text: 'Started making videos in high school. It has been the one thing I never stopped doing.' },
  { when: '2010 – 2012', title: 'First music video, first AV booth', text: 'Shot my first music video at 16, and ran the audio, video, projection, lighting and livestream for weekly services at Praise United IFMC Church.' },
  { when: '2012 – 2014', title: 'The Los Angeles Film School', text: 'Studied Film Science at The Los Angeles Film School in Hollywood, California.' },
  { when: '2013 – 2020', title: 'DJ & AV technician', text: 'Ran professional sound in high-volume live venues for Déjà Vu: real-time troubleshooting, consistent sound, the show never stops.' },
  { when: '2019', title: 'Incorporated Intrepid Media Giant, LLC', text: 'At the end of 2019 I made it official: my own production company, handling client relations, timelines, and on-location and studio productions delivered on budget.' },
  { when: '2021 – 2024', title: 'Virtual production at MyStudio Montrose', text: 'Green screen and virtual production with VR systems, DeckLink capture, Blackmagic Ultimatte and Unreal Engine, plus podcast production in Pro Tools.' },
  { when: '2021 – now', title: 'Head of Production, Living Your Life Without Limits', text: 'Full media operations: recording, editing, publishing and distributing podcasts and community outreach across every platform.' },
  { when: '2024 – now', title: 'Head of Production, Pressers', text: 'Filming and technical production for recorded radio performances: cameras, lighting, audio capture and post, delivered broadcast-ready.' },
  { when: 'Now', title: 'Video systems developer', text: 'I build the systems that make video: an AI editing studio, a creator school with its own toolkit, a garment studio, a virtual production suite and the tools behind them.' },
];

// Community and training
export const AFFILIATIONS = ['Blackmagic Collective · 6 years', 'Blackmagic Film Festival volunteer', 'NAMM Show volunteer since 2022', 'Adobe Live community member', 'PA Bootcamp 2024'];
