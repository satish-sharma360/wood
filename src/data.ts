export interface MenuItem { num: string; label: string; hint: string; src: string; }
export interface Service {
  num: string; tag: string; title: string; desc: string;
  materials: string[]; imgSrc: string; slotHint: string;
}
export interface Step {
  num: string; short: string; title: string; desc: string;
  deliverables: string[]; imgSrc: string;
}
export interface Project {
  id: string; category: string; title: string; year: string;
  location: string; span: number; aspect: string; imgSrc: string;
}

export const MENU_ITEMS: MenuItem[] = [
  { num: '01', label: 'ARCHITECTURE & VISION', hint: 'Wide interior of a low-lit gallery-like living room', src: 'https://picsum.photos/seed/cs-menu-01/1200/1400' },
  { num: '02', label: 'SERVICES',              hint: 'Detail of fluted timber panel with warm LED wash',   src: 'https://picsum.photos/seed/cs-menu-02/1200/1400' },
  { num: '03', label: 'SELECTED WORKS',        hint: 'Wardrobe interior with tinted glass and sensor lighting', src: 'https://picsum.photos/seed/cs-menu-03/1200/1400' },
  { num: '04', label: 'METHODOLOGY',           hint: 'Craftsman at bench planing a walnut panel',          src: 'https://picsum.photos/seed/cs-menu-04/1200/1400' },
  { num: '05', label: 'INQUIRE',               hint: 'Studio meeting room with material samples on table', src: 'https://picsum.photos/seed/cs-menu-05/1200/1400' },
];

export const TICKER_PHRASES = [
  'WALL PANELING', 'BESPOKE WARDROBES', 'SPATIAL ARCHITECTURE',
  'ARCHITECTURAL LIGHTING', 'TURNKEY EXECUTION', 'FLUTED TIMBER', 'ACOUSTIC SLAT',
];

export const SERVICES: Service[] = [
  {
    num: '01', tag: '— WALL PANELING',
    title: 'Architectural Wall Paneling',
    desc: 'Fluted timber, acoustic slat, book-matched stone. Every panel is CNC-milled off-site and dry-fitted before finish. Integrated warm LED arrays recess into a 4 mm channel.',
    materials: ['Fluted walnut', 'Acoustic oak slat', 'Book-matched onyx', 'Fumed eucalyptus'],
    imgSrc: 'https://picsum.photos/seed/cs-svc-paneling/1200/900',
    slotHint: 'Close-up of vertical fluted wood paneling with warm rim light',
  },
  {
    num: '02', tag: '— WARDROBES',
    title: 'Bespoke Wardrobe Systems',
    desc: 'Frameless tinted glass, sensor-triggered interior light, concealed leather-lined drawers. Carcasses built to a 0.2 mm tolerance in our Milano atelier.',
    materials: ['Tinted glass', 'Full-grain leather drawers', 'Soft-close alloy runners', 'Presence-sensor LED'],
    imgSrc: 'https://picsum.photos/seed/cs-svc-wardrobe/1200/900',
    slotHint: 'Illuminated walk-in wardrobe with tinted glass fronts',
  },
  {
    num: '03', tag: '— TURNKEY',
    title: 'Turnkey Spatial Execution',
    desc: 'From raw shell to the final calibration of the dimmer curves. One studio, one contract, one delivery date. We coordinate every trade so you never have to.',
    materials: ['Full site management', 'Bespoke joinery', 'Lighting calibration', 'Finish protection'],
    imgSrc: 'https://picsum.photos/seed/cs-svc-turnkey/1200/900',
    slotHint: 'Full room interior — living space with paneling, wardrobes and lighting integrated',
  },
];

export const STEPS: Step[] = [
  { num: '01', short: 'CONSULTATION',    title: 'Architectural Consultation & Site Survey',
    desc: 'A first visit, on your site. We measure, we listen, we photograph light through the room across a full day. Nothing is priced yet.',
    deliverables: ['On-site measure', 'Light study', 'Brief document'],
    imgSrc: 'https://picsum.photos/seed/cs-step-01/900/1100' },
  { num: '02', short: 'RENDER & BOARDS', title: '3D Render & Material Tactility Boards',
    desc: 'Photoreal renders paired with a physical box of material samples. You touch every finish before we cut a single board.',
    deliverables: ['Photoreal renders', 'Physical sample box', 'Detail drawings'],
    imgSrc: 'https://picsum.photos/seed/cs-step-02/900/1100' },
  { num: '03', short: 'OFF-SITE CRAFTING', title: 'Off-Site Precision Crafting',
    desc: 'Every panel and wardrobe is built in our atelier, dry-fitted, disassembled and shipped. Your site stays quiet.',
    deliverables: ['Panel milling', 'Wardrobe assembly', 'Factory dry-fit'],
    imgSrc: 'https://picsum.photos/seed/cs-step-03/900/1100' },
  { num: '04', short: 'INSTALLATION',    title: 'On-Site White-Glove Installation',
    desc: 'A four-person crew, floor protection, blackout curtains at every doorway. We hand you the space clean, calibrated and photographed.',
    deliverables: ['Site protection', 'Precision install', 'Lighting calibration', 'Final photography'],
    imgSrc: 'https://picsum.photos/seed/cs-step-04/900/1100' },
];

export const PROJECTS: Project[] = [
  { id: 'p1', category: 'RESIDENTIAL',   title: 'Villa Serana',          year: '2026', location: 'Como, IT',   span: 8, aspect: '16 / 10', imgSrc: 'https://picsum.photos/seed/cs-proj-01/1600/1000' },
  { id: 'p2', category: 'MODULAR',       title: 'Cabinet 03',            year: '2025', location: 'Delhi, IN',  span: 4, aspect: '4 / 5',   imgSrc: 'https://picsum.photos/seed/cs-proj-02/800/1000'  },
  { id: 'p3', category: 'COMMERCIAL',    title: 'The Reading Room',      year: '2025', location: 'Milano, IT', span: 5, aspect: '4 / 5',   imgSrc: 'https://picsum.photos/seed/cs-proj-03/1000/1250' },
  { id: 'p4', category: 'WALL ARTISTRY', title: 'Onyx Study',            year: '2025', location: 'Mumbai, IN', span: 7, aspect: '16 / 10', imgSrc: 'https://picsum.photos/seed/cs-proj-04/1600/1000' },
  { id: 'p5', category: 'RESIDENTIAL',   title: 'House with No Handles', year: '2024', location: 'Zurich, CH', span: 6, aspect: '4 / 3',   imgSrc: 'https://picsum.photos/seed/cs-proj-05/1200/900'  },
  { id: 'p6', category: 'MODULAR',       title: 'System VII',            year: '2024', location: 'Delhi, IN',  span: 6, aspect: '4 / 3',   imgSrc: 'https://picsum.photos/seed/cs-proj-06/1200/900'  },
];

export const FILTERS = ['ALL', 'RESIDENTIAL', 'COMMERCIAL', 'MODULAR', 'WALL ARTISTRY'] as const;
export const PROJECT_TYPES = ['RESIDENTIAL', 'COMMERCIAL', 'MODULAR SYSTEM', 'WALL ARTISTRY'] as const;

export const PRESS_LOGOS = ['DEZEEN', 'WALLPAPER*', 'AD INDIA', 'DESIGN ANTHOLOGY', 'ELLE DECOR', 'MONOCLE'];
