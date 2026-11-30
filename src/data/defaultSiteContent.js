import { CATEGORIES, PROJECTS, STATS } from './films';
import { SKILLS, SERVICES, TESTIMONIALS, EXPERIENCES } from './skills';

export const PRESET_IMAGES = [
  { label: 'Pankaj Portrait', value: '/assets/images/pankaj_regar_portrait.jpg' },
  { label: 'Nocturn (Automotive Night)', value: '/assets/images/nocturn_speed_of_shadows.jpg' },
  { label: 'After Hours (Music Video)', value: '/assets/images/after_hours_2026.jpg' },
  { label: 'The Journey (Mountain Doc)', value: '/assets/images/the_journey.jpg' },
  { label: 'Aura (Haute Couture Fashion)', value: '/assets/images/aura_haute_couture.jpg' },
  { label: 'Echoes of Tokyo (Neon Noir)', value: '/assets/images/echoes_of_tokyo.jpg' },
  { label: 'Solitude (Icelandic Aerial)', value: '/assets/images/solitude_icelandic.jpg' },
  { label: 'Chronos (High-Speed Speedway)', value: '/assets/images/chronos_speedway.jpg' },
];

export const DEFAULT_FAQS = [
  {
    q: 'What video codecs and raw rushes pipelines do you support?',
    a: 'We natively ingest and master all high-end cinema RAW codecs (REDCODE R3D, Sony Venice X-OCN, Blackmagic RAW), Apple ProRes 4444 XQ, Avid DNxHR, and 35mm / 16mm photochemical film scans.'
  },
  {
    q: 'How does remote editing and client review work?',
    a: 'We utilize Frame.io Camera-to-Cloud (C2C) for instant dailies ingestion and timecoded visual feedback. For real-time live grading and fine cut screening sessions, we broadcast ultra-low-latency 10-bit 4:2:2 NDI and Louper video streams directly to your browser or calibrated iPad Pro.'
  },
  {
    q: 'What is the standard turnaround time for commercial spots?',
    a: 'Standard commercial cuts (30s / 60s / 90s) typically see a first assembly rough cut within 48–72 hours of rushes delivery. Complete offline/online mastering, color grade, and multi-format delivery (16:9, 9:16, 4:5) are achieved within 5–7 business days depending on visual complexity.'
  },
  {
    q: 'What cinema color standards do you deliver in?',
    a: 'We master in wide-gamut calibrated color spaces and deliver DCI-P3 D65 (Cinema DCP), Rec.709 2.4 (Broadcast & Web), and HDR10 / Dolby Vision (1000 nits) mastering upon client specification.'
  }
];

export const DEFAULT_SITE_CONTENT = {
  brand: {
    name: 'Pankaj Regar',
    role: 'Cinematic Video Editor',
    avatar: '/assets/images/pankaj_regar_portrait.jpg',
    availabilityText: 'Available for Projects',
    mobileAvailabilityText: 'Available for Commercials & Films 2026',
    navCtaText: "Let's Talk",
    mobileNavCtaText: 'Get in Touch',
    pageTitle: 'Pankaj Regar — Cinematic Video Editor | Official Portfolio',
    footerEmail: 'pankajdangriwal54@gmail.com',
    footerInstagramHandle: '@pach.motion_1909',
    footerInstagramUrl: 'https://www.instagram.com/pach.motion_1909/',
    footerTagline: 'Built for Cinematic Portfolio Showcase',
    copyrightName: 'Pankaj Regar',
    navLabels: {
      home: 'Home',
      works: 'Works',
      about: 'About',
      services: 'Services',
      experience: 'Experience',
      contact: 'Contact',
    },
    socials: [
      { name: 'Instagram', href: 'https://www.instagram.com/pach.motion_1909/' },
      { name: 'YouTube', href: 'https://youtube.com' },
      { name: 'Vimeo', href: 'https://vimeo.com' },
      { name: 'LinkedIn', href: 'https://linkedin.com' },
    ],
  },
  home: {
    heroBadge: 'Cinematic Video Editor & Colorist',
    heroTitleLine1: 'Crafting Films That',
    heroTitleHighlight: 'Command Attention.',
    heroSubtitle:
      'Welcome to the official portfolio of Pankaj Regar. Cinematic Video Editor and Colorist shaping high-velocity commercial campaigns, music videos, narrative shorts, and branded cinema with obsessive attention to rhythm and visual poetry.',
    heroPrimaryCta: 'Explore Selected Works',
    heroSecondaryCta: 'Watch 2026 Showreel',
    heroTicks: [
      'High-Impact Dynamic Cutting',
      'Rhythm & Sound Design Sync',
      'Commercial & Narrative Finish',
    ],
    heroPhoto: '/assets/images/pankaj_regar_portrait.jpg',
    heroPhotoAlt: 'Pankaj Regar',
    stats: STATS,
    showreelBadge: 'Featured Presentation',
    showreelHeading: '2026 Master Cinematic Showreel',
    showreelSubtitle:
      'Click below to launch the interactive screening room with custom aspect ratio control and technical mastering telemetry.',
    recentBadge: 'Selected Work',
    recentHeading: 'Recent Projects',
    recentCtaText: 'Browse Complete Film Catalog',
    philosophyPhoto: '/assets/images/pankaj_regar_portrait.jpg',
    philosophyPhotoAlt: 'Pankaj Regar',
    philosophyBadge: 'Cinematic Editorial Philosophy',
    philosophyQuote: '"Every single cut must earn its place in the timeline."',
    philosophyDescription:
      'With over eight years shaping commercial spots, narrative shorts, and high-impact music videos, I bridge the crucial gap between on-set camera direction and the post-production finish. From raw 8K RED and ARRI rushes to fine color curves and sound design, every visual is calibrated for emotional resonance and cinema fidelity.',
    craftPillars: [
      {
        title: 'Kinetic Rhythm & Pacing',
        desc: 'Obsessive frame-level timing locked to musical downbeats, sub-bass impacts, and actor breathing.',
      },
      {
        title: 'ACES 1.3 Color Pipeline',
        desc: 'Scene-referred color science preserving subtle skin tones, highlight roll-off, and cinematic depth.',
      },
      {
        title: 'Photochemical Film Emulation',
        desc: 'Authentic Kodak Vision3 5219 and 2383 print stock emulation curves, halation, and organic grain.',
      },
      {
        title: 'Directing With Editorial Foresight',
        desc: 'Directing on-set with the editorial timeline in mind, saving production hours and maximizing impact.',
      },
    ],
    philosophyPrimaryCta: 'Full Bio & Pipeline Story',
    philosophySecondaryCta: 'Explore Rates & Turnaround',
    testimonialsBadge: 'Industry Trust',
    testimonialsHeading: 'Client & Producer Testimonials',
    testimonialsSubtitle:
      'Direct feedback from commercial agency leaders, automotive producers, and label commissioners.',
    testimonials: TESTIMONIALS,
    ctaBadge: 'Booking 2026 Productions',
    ctaHeading: 'Have a commercial or film project in mind?',
    ctaDescription:
      'Available for commercial directing, fine editorial cuts, music videos, and precision color grading worldwide.',
    ctaPrimaryText: 'Inquire For Booking',
    ctaSecondaryText: 'Explore Services & Deliverables',
  },
  works: {
    badge: 'Selected Works Catalog',
    heading: 'Commercials, Films & Visuals',
    subtitle:
      'A comprehensive catalog of cinematic editing projects, high-impact commercial spots, music videos, narrative shorts, and documentary cinema.',
    ndaTitle: 'Looking for unreleased brand campaigns or NDA master cuts?',
    ndaDescription:
      'Direct client review links, festival screeners, and private commercial rough cuts are available upon confidential request.',
    ndaButtonText: 'Request Private Reels',
    categories: CATEGORIES,
  },
  about: {
    badge: 'About the Editor',
    heading: 'Vision, Rhythm & Precision',
    subtitle:
      'Bridging emotional storytelling with high-end post-production discipline. Over eight years shaping commercial and narrative films.',
    portrait: '/assets/images/pankaj_regar_portrait.jpg',
    portraitAlt: 'Pankaj Regar',
    experienceValue: '8+',
    experienceTitle: 'Years in Cinematic Video Editing',
    experienceSubtitle: '45+ commercial & narrative credits',
    quote: '"Every single cut must earn its place in the timeline."',
    bioParagraphs: [
      'I am a Senior Cinematic Video Editor collaborating with commercial agencies, automotive brands, and independent film productions.',
      'My work spans high-velocity automotive commercials, underground music videos, sensitive observational documentaries, and atmospheric narrative shorts. Having shaped projects with precision cutting and atmospheric color grading, I bring a unique holistic sensibility to every frame.',
      'In the edit suite, I treat pacing like musical tempo. Every cut is calculated against the emotional curve of the scene, actor performance micro-beats, and sonic impacts. In the color grade, I employ scene-referred ACES color pipelines and authentic Kodak film stocks to give every picture cinematic gravity and tactile texture.',
    ],
    pillarsHeading: 'Core Storytelling Pillars',
    pillars: [
      {
        title: 'Kinetic Rhythm & Pacing',
        desc: 'Obsessive frame-level timing synced to musical downbeats, sub-bass impacts, and actor breathing.',
      },
      {
        title: 'ACES 1.3 Color Pipeline',
        desc: 'Mastery in wide-gamut scene-referred color science, maintaining highlight roll-off and skin tones.',
      },
      {
        title: 'Photochemical Film Emulation',
        desc: 'Expertise in Kodak Vision3 5219 and 2383 print film emulation curves, halation, and gate weave.',
      },
      {
        title: 'Full-Spectrum Editorial Discipline',
        desc: 'Approaching every project with deep storytelling rhythm, saving production revisions and delivering tight, emotional cuts.',
      },
    ],
    primaryCta: 'Explore Services & Rates',
    secondaryCta: 'Inquire For Booking',
  },
  services: {
    badge: 'Capabilities & Deliverables',
    heading: 'Services & Rates',
    subtitle:
      'From raw rushes ingestion and narrative pacing to obsessive timeline rhythm and theater-ready color mastering.',
    items: SERVICES,
    workflowEyebrow: 'Collaborative Timeline',
    workflowHeading: 'The 4-Stage Post-Production Workflow',
    workflowStages: [
      {
        step: 'STAGE 01',
        title: 'Ingestion & Sync',
        desc: '8K/4K raw ingestion, checksum verification, audio sync, and ProRes proxy generation.',
      },
      {
        step: 'STAGE 02',
        title: 'Assembly & Fine Cut',
        desc: 'Pacing passes, rhythm timing against score, match cuts, and fine-tuning review iterations.',
      },
      {
        step: 'STAGE 03',
        title: 'Color & Audio Finish',
        desc: 'Cinema color grading, film emulation, halation curves, and -14/-24 LUFS audio mix.',
      },
      {
        step: 'STAGE 04',
        title: 'Cinema DCI Delivery',
        desc: 'Uncompressed ProRes 4444 XQ masters, social cutdowns (9:16, 4:5), and DCP cinema package.',
      },
    ],
    faqHeading: 'Frequently Asked Questions',
    faqSubtitle: 'Protocols, technical standards, and international collaboration details.',
    faqs: DEFAULT_FAQS,
    bottomCta: 'Start an Editing Inquiry',
  },
  experience: {
    badge: 'Career & Technical Toolkit',
    heading: 'Experience & Arsenal',
    subtitle:
      'Eight years of post-production discipline, commercial cutting room leadership, and hardware engineering.',
    timelineHeading: 'Career Timeline',
    timelineSubtitle: 'Key agency, studio, and commercial editorial roles.',
    experiences: EXPERIENCES,
    skillsEyebrow: 'Software Mastery',
    skillsHeading: 'NLE Suites & Color Management',
    skills: SKILLS,
    hardwareHeading: 'Studio Hardware & Monitoring Infrastructure',
    hardwarePipeline: [
      { label: 'Primary NLE & Grade Suite', val: 'DaVinci Resolve Studio 19 + Micro Panel' },
      { label: 'Monitoring Calibration', val: 'Sony BVM-HX310 4K HDR (1000 nits) & LG C3 OLED' },
      { label: 'Storage & I/O Bandwidth', val: '128TB RAID 0 High-Speed NVMe Scratch Array (4200 MB/s)' },
      { label: 'Remote Review & Dailies', val: 'Frame.io C2C (Camera to Cloud), Louper & NDI Low-Latency' },
    ],
    endorsementsHeading: 'Client Endorsements',
    endorsementsSubtitle:
      'Verified feedback from global commercial agencies, producers, and brand heads.',
  },
  contact: {
    badge: 'Get in Touch',
    heading: 'Video Editing Bookings & Inquiries',
    subtitle:
      'Available for commercial campaigns, high-impact music videos, narrative shorts, and color grading for clients worldwide.',
    introHeading: "Let's create something unforgettable.",
    introDescription:
      'Whether you need high-impact commercial editing, festival narrative cuts, or precision timeline finishing, reach out with your project parameters.',
    emailLabel: 'Direct Email',
    directEmail: 'pankajdangriwal54@gmail.com',
    instagramLabel: 'Instagram Direct',
    instaHandle: '@pach.motion_1909',
    instaUrl: 'https://www.instagram.com/pach.motion_1909/',
    infoCards: [
      {
        title: 'Editorial & Finishing Studio',
        desc: 'Collaborating with commercial agencies & directors',
        icon: 'Globe',
      },
      {
        title: 'Response Time',
        desc: 'Replies usually within 12–24 business hours',
        icon: 'Clock',
      },
      {
        title: 'Remote Sessions',
        desc: 'Real-time Frame.io & NDI live streaming',
        icon: 'Globe',
      },
    ],
    formHeading: 'Project Inquiry Form',
    formSubtitle: 'Share your deliverables, timeline, and scope to initiate booking.',
    projectTypes: [
      'Commercial / Brand Film',
      'Music Video',
      'Narrative Short / Feature',
      'Documentary',
      'Color Grading & Finishing Only',
      'High-End Video Editing Only',
      'Other Collaboration',
    ],
    budgetOptions: [
      'Under ₹25,000',
      '₹25,000 — ₹75,000',
      '₹75,000 — ₹1,50,000',
      '₹1,50,000 — ₹3,00,000',
      '₹3,00,000+ (High-End Master)',
      'To be discussed / Flexible',
    ],
  },
};

export function cloneDefaultSiteContent() {
  return JSON.parse(JSON.stringify(DEFAULT_SITE_CONTENT));
}

function isPlainObject(val) {
  return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
}

/**
 * Recursively merge stored site content over defaults so missing keys fall back safely
 * while arrays (stats, testimonials, services, etc.) reflect saved edits verbatim.
 */
export function mergeSiteContent(defaults, stored) {
  if (!isPlainObject(stored)) return JSON.parse(JSON.stringify(defaults));
  const result = {};
  for (const key of Object.keys(defaults)) {
    const defVal = defaults[key];
    const stoVal = stored[key];
    if (stoVal === undefined || stoVal === null) {
      result[key] = Array.isArray(defVal) || isPlainObject(defVal)
        ? JSON.parse(JSON.stringify(defVal))
        : defVal;
    } else if (Array.isArray(defVal)) {
      result[key] = Array.isArray(stoVal) ? stoVal : JSON.parse(JSON.stringify(defVal));
    } else if (isPlainObject(defVal)) {
      result[key] = mergeSiteContent(defVal, stoVal);
    } else {
      result[key] = stoVal;
    }
  }
  return result;
}

export { PROJECTS };
