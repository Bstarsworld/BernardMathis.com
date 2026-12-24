import { WorkItem } from '../types';

export const ME = {
  name: 'Bernard Mathis Jr.',
  alias: 'Bstar',
  headline: 'Digital Media Producer · Videographer · Video Systems Developer',
  location: 'Los Angeles Area, CA',
  company: 'Intrepid Media Giant, LLC',
  email: 'info@intrepidmediagiant.com',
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

// link: only for the ones open to the public. For the rest, visitors read about them and see the pictures.
export type Build = { id: string; name: string; kicker: string; text: string; points: string[]; shots: { src: string; t: string }[]; link?: { url: string; label: string } };

// My creations, in the order they are shown: one row each, all in the same layout
export const CREATIONS: Build[] = [
  {
    id: 'daw',
    name: 'Intrepid DAW',
    kicker: 'A free recording studio in your browser',
    text: 'A full music studio that opens in a browser tab. Record vocals, make beats, play instruments, mix, and work on the same song with someone else live. There is nothing to install, and it is free.',
    points: ['Record, comp and edit vocals', 'Drum machine and piano roll', '140 instruments and drum kits', 'A full mixer with vocal effects', 'Make music together, live', 'Saves to the cloud as you work'],
    shots: [
      { src: '/shots/daw-edit.jpg', t: 'Intrepid DAW: a full song on the timeline' },
      { src: '/shots/daw-mix.jpg', t: 'Intrepid DAW: the mixer' },
      { src: '/shots/daw-rack.jpg', t: 'Intrepid DAW: the drum machine' },
      { src: '/shots/daw-roll.jpg', t: 'Intrepid DAW: the piano roll' },
      { src: '/shots/daw-fx.jpg', t: 'Intrepid DAW: vocal effects' },
    ],
    link: { url: 'https://intrepiddaw.com', label: 'Try it free at intrepiddaw.com' },
  },
  {
    id: 'content101',
    name: 'Content 101',
    kicker: 'A creator school with its own toolkit',
    text: 'Where creators learn and make. The Lecture Hall teaches and The Lab does the work: shorts from long videos, captions, upscaling, relighting, color grading, a live camera coach and a planner, all in one place.',
    points: ['Shorts and captions', 'Upscale, sharpen and relight', 'Split a song into stems', 'A live camera coach'],
    shots: [
      { src: '/shots/c101-portal.jpg', t: 'Content 101: the Student Portal' },
      { src: '/shots/c101-focus.jpg', t: 'Content 101 Focus: a soft face, sharpened (before and after)' },
      { src: '/shots/c101-shorts.jpg', t: 'Content 101 Shorts: a long video, cut into clips' },
      { src: '/shots/c101-relight.jpg', t: 'Content 101 Relight' },
      { src: '/shots/c101-coach.jpg', t: 'Content 101 Camera Coach' },
    ],
    link: { url: 'https://content101.app', label: 'Sign up at content101.app' },
  },
  {
    id: 'studio',
    name: 'The Studio',
    kicker: 'My AI editing system',
    text: 'Drop in a raw take, or let an AI avatar present, and it hands back a finished video. It hears every word, plans the visuals, builds the 3D animation, then adds the captions and sound.',
    points: ['Raw take in, finished video out', 'Custom 3D and motion graphics', 'Captions and sound design', 'AI avatars when there is no footage'],
    shots: [
      { src: '/shots/studio-mission.jpg', t: 'The Studio: Mission Control' },
      { src: '/shots/studio-money-printer.jpg', t: 'The Studio: Money Printer AI' },
    ],
  },
  {
    id: 'violet',
    name: 'Science with Violet',
    kicker: 'A 3D science world for kids',
    text: 'Free science games that run in the browser, made to go with the Science with Violet video show. Kids create their own scientist, fly to other planets, mix potions and build a lab, and learn real science along the way.',
    points: ['Space Explorers, a 3D adventure', 'Potion Lab with 13 reactions', 'Build your own science lab', 'Experiments to try at home'],
    shots: [
      { src: '/shots/violet-home.jpg', t: 'Science with Violet: Planet Violet' },
      { src: '/shots/violet-lab.jpg', t: 'Science with Violet: the Potion Lab' },
      { src: '/shots/violet-games.jpg', t: 'Science with Violet: the arcade' },
    ],
    link: { url: 'https://sciencewithviolet.com', label: 'Play at sciencewithviolet.com' },
  },
];

// one finished edit from The Studio, to play with sound
export const EDIT = { id: 'edit-bernard-3dstudio', title: 'One Twenty Property Care', note: 'A finished edit, starring my dad' };

// The tools Bernard built for his own productions (a tab each)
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
    text: 'A portable, fully offline previs and virtual-production studio for the Mac. Build a 3D set, key live green screen straight from capture cards, match the real lens and camera height, switch cameras like an ATEM with ISO recording, and hand DaVinci Resolve clean plates and edit points. It comes free with Content 101.',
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
];

// Intrepid Media Giant, LLC and its mascot, Intrepid Bot
export const COMPANY = {
  name: 'Intrepid Media Giant, LLC',
  since: 'Incorporated at the end of 2019',
  text: [
    'At the end of 2019 I made it official and incorporated my own production company, Intrepid Media Giant, LLC.',
    'It is the home of everything on this page: music videos and cyphers, podcasts, brand endorsements, virtual production, Intrepid DAW, Content 101 and the Studio.',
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

// The shows Bernard helps run (Pressers Radio, Living Your Life Without Limits); loops in /public/media
export const SHOWS = [
  {
    id: 'pressers',
    name: 'Pressers Radio',
    role: 'One of the founders · Head of Production',
    logo: '/logos/pressers.png',
    loop: 'pressers-loop',
    text: 'I helped found Pressers Radio, a music and culture platform for independent artists, and I run its production: the cameras, lighting, sound, sets and the edit.',
    points: ['Heat Check, the weekly music & sports show', 'The Pressers Draft, a full draft-night broadcast', 'Cyphers and live radio sessions', 'Built from the idea to the screen'],
    video: 'pressers-heatcheck',
  },
  {
    id: 'lylwl',
    name: 'Living Your Life Without Limits',
    role: 'Head of Production since 2021',
    logo: '/logos/lylwl-white.png',
    loop: 'lylwl-loop',
    text: 'The health and wellness platform of Shannon Jackson, RN, "The People\'s Nurse". I run the media: I have filmed nearly every episode of her show, and I edit, publish and share every one of them.',
    points: ['The LYLWL podcast, filmed in studio', 'Health talks with doctors and experts', 'Street Love community outreach', 'Every episode on every platform'],
    video: 'lylwl-menshealth',
  },
];

// the show episodes the Watch buttons open (in the same player as the films)
export const SHOW_VIDEOS: WorkItem[] = [
  { id: 'pressers-heatcheck', title: 'Heat Check · Pressers Radio', category: 'podcasts-series', categoryLabel: 'Pressers Radio', description: 'The weekly music and sports show from Pressers Radio.', detailedNote: 'Produced by Bstar, one of the founders and Head of Production.', videoId: 'Zmejmr_w-n4', videoType: 'regular', tags: ['Podcast', 'Pressers'], software: ['DaVinci Resolve Studio'], thumbnailUrl: 'https://i.ytimg.com/vi/Zmejmr_w-n4/hqdefault.jpg' },
  { id: 'lylwl-menshealth', title: "Men's Health Matters · LYLWL", category: 'podcasts-series', categoryLabel: 'Living Your Life Without Limits', description: 'Shannon Jackson, RN, "The People\'s Nurse", on the wake-up call every man needs.', detailedNote: 'Filmed and edited by Bstar, Head of Production.', videoId: '4y-v7lYIWAs', videoType: 'regular', tags: ['Podcast', 'Health'], software: ['Panasonic GH6', 'DaVinci Resolve Studio'], thumbnailUrl: 'https://i.ytimg.com/vi/4y-v7lYIWAs/hqdefault.jpg' },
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
  { when: 'Age 15 – 2012', title: 'First camera, first AV booth', text: 'Started making videos in high school and never stopped. Ran audio, video, lighting and the livestream for weekly services at Praise United IFMC Church.' },
  { when: '2012 – 2014', title: 'The Los Angeles Film School', text: 'Studied Film Science in Hollywood, California.' },
  { when: '2013 – 2020', title: 'DJ & AV technician', text: 'Ran sound in packed live venues for Déjà Vu: the show never stops.' },
  { when: '2019', title: 'Founded Intrepid Media Giant, LLC', text: 'My own production company: clients, shoots and studio productions, delivered on budget.' },
  { when: '2021 – 2024', title: 'Virtual production, MyStudio Montrose', text: 'Green screen and virtual production with Unreal Engine, Ultimatte and live capture.' },
  { when: '2021 – now', title: 'Head of Production, Living Your Life Without Limits', text: 'I run the media for Shannon Jackson, RN: filming, editing and publishing the show.' },
  { when: '2024 – now', title: 'A founder of Pressers Radio', text: 'One of the founders and Head of Production: Heat Check, radio sessions, cyphers and the Pressers Draft.' },
  { when: 'Now', title: 'Building my own software', text: 'A free recording studio, a creator school, an AI editing system, science games for kids and the tools I use on my own shoots.' },
];

// Community and training
export const AFFILIATIONS = ['Blackmagic Collective · 6 years', 'Blackmagic Film Festival volunteer', 'NAMM Show volunteer since 2022', 'Adobe Live community member', 'PA Bootcamp 2024'];
