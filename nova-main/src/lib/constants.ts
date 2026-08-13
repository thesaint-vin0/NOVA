import type {
  ProductModel,
  ProductFinish,
  StorageOption,
  ProtectionOption,
  Hotspot,
} from '@/types';

// ─── Brand ────────────────────────────────────────────────

export const BRAND = {
  name: 'NOVA',
  productName: 'NOVA ONE',
  tagline: 'The future of focused work.',
  heroSubtext:
    'One intelligent device. Everything you need to focus, organize, and move faster.',
  domain: 'nova-one.example.com',
};

// ─── Product Models ────────────────────────────────────────

export const MODELS: ProductModel[] = [
  {
    id: 'nova-one',
    name: 'NOVA ONE',
    tagline: 'The essential focus device.',
    price: 299,
    features: ['Focus Mode', 'Smart Workspace', '12-hour battery', '128 GB base'],
  },
  {
    id: 'nova-one-pro',
    name: 'NOVA ONE PRO',
    tagline: 'For serious deep work.',
    price: 399,
    features: [
      'Everything in NOVA ONE',
      'Adaptive Intelligence',
      '18-hour battery',
      '256 GB base',
    ],
    recommended: true,
  },
  {
    id: 'nova-one-ultra',
    name: 'NOVA ONE ULTRA',
    tagline: 'The complete workflow engine.',
    price: 499,
    features: [
      'Everything in PRO',
      'Titanium finish included',
      '24-hour battery',
      '512 GB base',
    ],
  },
];

// ─── Finishes ──────────────────────────────────────────────

export const FINISHES: ProductFinish[] = [
  {
    id: 'obsidian',
    name: 'Obsidian',
    color: '#1a1a22',
    metalness: 0.9,
    roughness: 0.25,
    price: 0,
    swatch: 'linear-gradient(135deg, #2a2a35 0%, #0a0a0e 100%)',
  },
  {
    id: 'silver',
    name: 'Silver',
    color: '#c8ccd4',
    metalness: 1.0,
    roughness: 0.15,
    price: 30,
    swatch: 'linear-gradient(135deg, #e8eaee 0%, #a0a4ae 100%)',
  },
  {
    id: 'titanium',
    name: 'Titanium',
    color: '#8a8a93',
    metalness: 0.85,
    roughness: 0.35,
    price: 50,
    swatch: 'linear-gradient(135deg, #9a9a9e 0%, #5a5a62 100%)',
  },
];

// ─── Storage ───────────────────────────────────────────────

export const STORAGE: StorageOption[] = [
  { id: '128gb', label: '128 GB', price: 0 },
  { id: '256gb', label: '256 GB', price: 40 },
  { id: '512gb', label: '512 GB', price: 90 },
];

// ─── Protection ────────────────────────────────────────────

export const PROTECTION: ProtectionOption[] = [
  { id: 'none', label: 'None', price: 0 },
  { id: 'standard-case', label: 'Standard Case', price: 20 },
  { id: 'premium-case', label: 'Premium Case', price: 35 },
];

// ─── Hotspots ──────────────────────────────────────────────

export const HOTSPOTS: Hotspot[] = [
  {
    id: 'display',
    label: '01 — Display',
    title: 'DISPLAY',
    description:
      'A 5.8-inch adaptive OLED panel that shifts between focus mode and full workspace. Crisp in any light, tuned for deep reading.',
    position: [0, 0.35, 0.55],
  },
  {
    id: 'dial',
    label: '02 — Control Dial',
    title: 'CONTROL DIAL',
    description:
      'A tactile machined dial for navigating tasks, timers, and views without lifting your eyes from the screen.',
    position: [0, -0.15, 0.6],
  },
  {
    id: 'core',
    label: '03 — Smart Core',
    title: 'SMART CORE',
    description:
      'The intelligence behind your workflow. Learns your patterns and surfaces what matters before you ask.',
    position: [0, -0.05, -0.2],
  },
  {
    id: 'battery',
    label: '04 — Battery',
    title: 'BATTERY',
    description:
      'Up to 24 hours of focused use. Fast-charge to 50% in 15 minutes so you never miss a flow state.',
    position: [0, -0.4, 0.3],
  },
];

// ─── Story Sections ────────────────────────────────────────

export const STORY_SECTIONS = [
  {
    eyebrow: 'Section 01',
    title: 'Meet NOVA ONE',
    body: 'One intelligent device. Everything you need to focus, organize, and move faster.',
  },
  {
    eyebrow: 'Section 02',
    title: 'Designed around your attention',
    body: 'Every detail is engineered to keep you in flow and out of your inbox.',
  },
  {
    eyebrow: 'Section 03',
    title: 'Built for deep focus',
    body: 'Silence the noise. NOVA ONE creates the conditions for your best work.',
  },
  {
    eyebrow: 'Section 04',
    title: 'Everything in one place',
    body: 'Tasks, notes, timers, and your workflow — unified in a single, calm interface.',
  },
  {
    eyebrow: 'Section 05',
    title: 'Power that stays out of your way',
    body: 'All-day battery and adaptive intelligence that works in the background.',
  },
  {
    eyebrow: 'Section 06',
    title: 'Made for your workflow',
    body: 'NOVA ONE adapts to you — not the other way around.',
  },
  {
    eyebrow: 'Section 07',
    title: 'Choose your NOVA ONE',
    body: 'Three models. One purpose: helping you focus on what matters.',
  },
] as const;

// ─── Cinematic Scroll Narrative ────────────────────────────

export const NARRATIVE_LINES = [
  'Everything starts with focus.',
  'The noise disappears.',
  'Your workflow becomes clearer.',
  'Your tools become one experience.',
  'You get more done.',
] as const;

// ─── Features ───────────────────────────────────────────────

export const FEATURES = [
  {
    id: 'focus',
    eyebrow: 'Focus Mode',
    title: 'Focus without friction.',
    body: 'NOVA ONE removes distractions so your attention stays where it matters.',
    icon: 'Target',
  },
  {
    id: 'workspace',
    eyebrow: 'Smart Workspace',
    title: 'Everything in one place.',
    body: 'Tasks, notes, timers, and your workflow — without the clutter.',
    icon: 'LayoutGrid',
  },
  {
    id: 'intelligence',
    eyebrow: 'Adaptive Intelligence',
    title: 'Built around the way you work.',
    body: 'NOVA ONE adapts to your workflow instead of forcing you to adapt to it.',
    icon: 'BrainCircuit',
  },
  {
    id: 'battery',
    eyebrow: 'Battery',
    title: 'Power that keeps up.',
    body: 'Designed to stay with you through the day — up to 24 hours of focused use.',
    icon: 'BatteryCharging',
  },
] as const;

// ─── Comparison ─────────────────────────────────────────────

export const COMPARISON = [
  { feature: 'Focus Mode', nova: true, traditional: false },
  { feature: 'Smart Workspace', nova: true, traditional: 'Limited' },
  { feature: 'Unified Controls', nova: true, traditional: false },
  { feature: 'Personalized Workflow', nova: true, traditional: 'Limited' },
  { feature: 'Minimal Setup', nova: true, traditional: false },
  { feature: 'Adaptive Intelligence', nova: true, traditional: false },
  { feature: 'All-day Battery', nova: true, traditional: false },
];

// ─── Testimonials ──────────────────────────────────────────

export const TESTIMONIALS = [
  {
    quote: 'NOVA ONE completely changed how I structure my workday.',
    name: 'Maya Chen',
    role: 'Product Designer',
    initials: 'MC',
  },
  {
    quote: "I've never felt this in control of my attention. It's like a calm room for my mind.",
    name: 'Daniel Reyes',
    role: 'Startup Founder',
    initials: 'DR',
  },
  {
    quote: 'The focus mode alone is worth it. My deep work sessions doubled.',
    name: 'Priya Sharma',
    role: 'Software Engineer',
    initials: 'PS',
  },
  {
    quote: 'Finally, a device that removes the clutter instead of adding to it.',
    name: 'Tom Walker',
    role: 'Author & Researcher',
    initials: 'TW',
  },
  {
    quote: 'It replaced four apps and a notebook. My workflow has never been cleaner.',
    name: 'Sara Lindqvist',
    role: 'Creative Director',
    initials: 'SL',
  },
];

// ─── Navigation ────────────────────────────────────────────

export const NAV_LINKS = [
  { label: 'Product', href: '#hero' },
  { label: 'Features', href: '#features' },
  { label: 'Technology', href: '#technology' },
  { label: 'Pricing', href: '#pricing' },
] as const;
