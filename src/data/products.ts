import { getAssetUrl } from '../lib/utils';

export interface FinishOption {
  id: string;
  name: string;
  colorCode: string;
  image: string;
  material: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: 'Table Lamps' | 'Floor Lamps' | 'Pendants' | 'Wall Sconces';
  categorySlug: 'table' | 'floor' | 'pendants' | 'sconces';
  price: number;
  featured?: boolean;
  dimensions: {
    height: string;
    width: string;
    depth: string;
    weight: string;
    cordLength?: string;
  };
  specifications: {
    illumination: string;
    colorTemp: string;
    dimming: string;
    voltage: string;
    certification: string;
  };
  materials: string[];
  finishes: FinishOption[];
  description: string;
  editorialNote: string;
  gallery: string[];
  callouts?: {
    id: string;
    label: string;
    detail: string;
    top: string; // percentage for desktop placement
    left: string;
  }[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'kora-table-lamp',
    slug: 'kora-table-lamp',
    name: 'KORA Sculptural Lamp',
    tagline: 'Monolithic bronze pedestal with a quiet mouth-blown celestial orb.',
    category: 'Table Lamps',
    categorySlug: 'table',
    price: 1850,
    featured: true,
    dimensions: {
      height: '52 cm (20.5 in)',
      width: '18 cm (7.1 in)',
      depth: '18 cm (7.1 in)',
      weight: '8.4 kg (18.5 lbs)',
      cordLength: '2.5 m woven fabric cord',
    },
    specifications: {
      illumination: 'Integrated 12W warm OLED luminaire',
      colorTemp: '2400K ultra-warm amber glow',
      dimming: 'Integrated continuous rotary tactile dimmer',
      voltage: '100–240V universal adapter included',
      certification: 'CE, UKCA, UL Listed componentry',
    },
    materials: [
      'Hand-cast patinated bronze',
      'Solid carved basalt stone plinth',
      'Mouth-blown acid-etched opal glass',
      'Brushed tactile brass switch junction',
    ],
    finishes: [
      {
        id: 'smoked-obsidian',
        name: 'Smoked Obsidian Bronze',
        colorCode: '#262423',
        image: getAssetUrl('images/noctra-kora-obsidian.png'),
        material: 'Hand-torched oxidized bronze with dark soot patina',
      },
      {
        id: 'raw-brass-travertine',
        name: 'Raw Brass & Travertine',
        colorCode: '#B89B66',
        image: getAssetUrl('images/noctra-kora-brass.png'),
        material: 'Natural brushed unlacquered brass with porous Roman travertine',
      },
      {
        id: 'verdigris-bronze',
        name: 'Verdigris Aged Patina',
        colorCode: '#3C4E49',
        image: getAssetUrl('images/noctra-kora-patina.png'),
        material: 'Cold chemical oxidation patina over forged architectural bronze',
      },
    ],
    description:
      'KORA is conceived as a monumental presence at human scale. Each piece begins as molten bronze poured into hand-carved sand molds, creating organic fissure details that ensure no two castings are ever identical. Atop the rugged stone plinth sits a mouth-blown frosted glass sphere, projecting a gentle 2400K radiance reminiscent of dusk horizon light.',
    editorialNote:
      'Engineered without visible fasteners. The tactile rotary dimmer offers an analog resistance tuned to emulate the smooth feel of archival photographic lenses.',
    gallery: [
      getAssetUrl('images/noctra-kora-obsidian.png'),
      getAssetUrl('images/noctra-kora-brass.png'),
      getAssetUrl('images/noctra-kora-patina.png'),
      getAssetUrl('images/craftsmanship-detail.jpg'),
      getAssetUrl('images/living-space-dusk.jpg'),
    ],
    callouts: [
      {
        id: 'diffuser',
        label: 'Mouth-Blown Diffuser',
        detail: 'Tri-layer acid-etched borosilicate glass for zero-glare, continuous 2400K luminescence.',
        top: '22%',
        left: '52%',
      },
      {
        id: 'junction',
        label: 'Cast Bronze Monolith',
        detail: 'Lost-wax cast architectural bronze with hand-ground relief edges and hidden micro-dimmer.',
        top: '56%',
        left: '42%',
      },
    ],
  },
  {
    id: 'monolith-pendant',
    slug: 'monolith-pendant',
    name: 'MONOLITH Linear Pendant',
    tagline: 'Suspended architectural beam casting quiet linear downlight across monolithic surfaces.',
    category: 'Pendants',
    categorySlug: 'pendants',
    price: 3400,
    featured: true,
    dimensions: {
      height: '14 cm (5.5 in)',
      width: '138 cm (54.3 in)',
      depth: '12 cm (4.7 in)',
      weight: '16.2 kg (35.7 lbs)',
      cordLength: '3.0 m dual ultra-fine aircraft suspension cables',
    },
    specifications: {
      illumination: 'High-CRI (Ra>98) diffused linear warm LED',
      colorTemp: '2700K to 2200K dim-to-warm',
      dimming: 'Phase/TRIAC, 0-10V and DALI-2 compatible',
      voltage: '120–240V architectural junction driver',
      certification: 'CE, UKCA, UL Listed',
    },
    materials: [
      'Heavy-gauge cast blackened bronze',
      'Recessed gold-leaf interior reflector baffle',
      'Aircraft-grade braided suspension wire',
    ],
    finishes: [
      {
        id: 'blackened-bronze',
        name: 'Blackened Bronze Cast',
        colorCode: '#262423',
        image: getAssetUrl('images/noctra-monolith-pendant.jpg'),
        material: 'Deep blackened bronze casing with hand-chiseled interior cavity',
      },
    ],
    description:
      'Suspended with micro-fine steel cables that disappear in ambient evening light, MONOLITH floats as an imposing horizontal axis. The fixture combines rugged raw brutalist casting with an optically tuned gold-leaf internal reveal, washing dining surfaces or studio tables with a glare-free curtain of warmth.',
    editorialNote:
      'Designed to anchor communal tables and dining rituals with serene, focused geometry.',
    gallery: [
      getAssetUrl('images/noctra-monolith-pendant.jpg'),
      getAssetUrl('images/craftsmanship-detail.jpg'),
      getAssetUrl('images/living-space-dusk.jpg'),
    ],
  },
  {
    id: 'luna-wall-sconce',
    slug: 'luna-wall-sconce',
    name: 'LUNA Eclipse Sconce',
    tagline: 'Crescent of cast iron and hand-brushed brass with ambient indirect wall-graze aura.',
    category: 'Wall Sconces',
    categorySlug: 'sconces',
    price: 1200,
    featured: true,
    dimensions: {
      height: '42 cm (16.5 in)',
      width: '26 cm (10.2 in)',
      depth: '8 cm (3.1 in)',
      weight: '4.8 kg (10.5 lbs)',
    },
    specifications: {
      illumination: 'Concealed perimeter LED halo strip 9W',
      colorTemp: '2200K candlelight warmth',
      dimming: 'Mains phase cut dimming',
      voltage: '100–240V hardwire backplate',
      certification: 'CE, IP44 (suitable for sheltered damp environments)',
    },
    materials: [
      'Raw volcanic slag cast iron',
      'Hand-brushed jewelers brass crescent inlay',
      'Matte black anodized aluminum wall mounting bracket',
    ],
    finishes: [
      {
        id: 'slag-brass',
        name: 'Volcanic Iron & Brass',
        colorCode: '#3A3937',
        image: getAssetUrl('images/noctra-luna-sconce.jpg'),
        material: 'High-texture sand-cast volcanic iron with satin brass reflection shield',
      },
    ],
    description:
      'LUNA transforms vertical drywall or stone masonry into a radiant canvas. The curved cast-iron crescent obstructs direct line-of-sight to the light source, instead projecting a halo of amber illumination that highlights textural imperfections in architectural walls.',
    editorialNote:
      'Can be installed in four rotational orientations (vertical, inverted, or diagonal canted) to sculpt wall shadows.',
    gallery: [
      getAssetUrl('images/noctra-luna-sconce.jpg'),
      getAssetUrl('images/craftsmanship-detail.jpg'),
      getAssetUrl('images/living-space-dusk.jpg'),
    ],
  },
  {
    id: 'solis-floor-lamp',
    slug: 'solis-floor-lamp',
    name: 'SOLIS Articulated Floor Lamp',
    tagline: 'Cantilevered reading lamp poised on a raw quarry basalt monolith.',
    category: 'Floor Lamps',
    categorySlug: 'floor',
    price: 2950,
    dimensions: {
      height: '185 cm (72.8 in)',
      width: '74 cm (29.1 in)',
      depth: '32 cm (12.6 in)',
      weight: '24.5 kg (54.0 lbs)',
      cordLength: '3.5 m hand-braided charcoal cord with step switch',
    },
    specifications: {
      illumination: '14W high-efficiency directional LED module',
      colorTemp: '2700K soothing reading index',
      dimming: 'Smooth rotary step switch on stone base',
      voltage: '100–240V universal',
      certification: 'CE, UL Listed',
    },
    materials: [
      'Raw quarry split basalt counterweight',
      'Solid hand-turned unlacquered brass pivot arm',
      'Blown milk glass radiant diffuser sphere',
    ],
    finishes: [
      {
        id: 'basalt-brass',
        name: 'Charcoal Basalt & Brass',
        colorCode: '#1E1F1E',
        image: getAssetUrl('images/noctra-solis-floor.jpg'),
        material: 'Rough-hewn split basalt base with aged patinated brass mast',
      },
    ],
    description:
      'Balancing heavy tectonic mass against delicate linear tension, SOLIS anchors reading armchairs and low lounge groupings. The counterbalance pivot allows 360-degree rotation and vertical fine-adjustment with single-finger touch.',
    editorialNote:
      'Each base is sourced from volcanic basalt quarries and chisel-dressed entirely by hand.',
    gallery: [
      getAssetUrl('images/noctra-solis-floor.jpg'),
      getAssetUrl('images/craftsmanship-detail.jpg'),
      getAssetUrl('images/living-space-dusk.jpg'),
    ],
  },
];

export const BRAND_STORY = {
  name: 'NOCTRA',
  motto: 'Lighting for Quiet Spaces',
  manifesto:
    'We reject clinical brightness and disposable fixtures. In an overstimulated world, NOCTRA designs lighting as quiet sculpture—grounding spaces with honest cast bronze, monolithic stone, and the comforting aura of dusk.',
  craftsmanship: {
    heading: 'Artisanal Casting & Honest Imperfection',
    subheading: 'Lost-wax casting, organic patinas, and zero decorative excess.',
    description:
      'Every luminaire is produced in limited studio batches. We work exclusively with heavy architectural metals—sand-cast bronze, forged iron, and unlacquered brass—that naturally age with dignity and develop a bespoke patina over decades of quiet domestic life.',
    stats: [
      { value: '2400K', label: 'Tuned Color Temperature' },
      { value: '100%', label: 'Solid Cast Architecture' },
      { value: 'Ra 98+', label: 'Color Rendering Fidelity' },
      { value: '0', label: 'Visible Exterior Screws' },
    ],
  },
  faqs: [
    {
      q: 'What makes NOCTRA illumination unique?',
      a: 'We tune our optical emitters exclusively between 2200K and 2700K—the soothing spectrum of fading daylight and candlelight. By eliminating high-frequency blue wavelength spike, our fixtures create an immediate sensory downshift in living and resting rooms.',
    },
    {
      q: 'How do the cast bronze and brass finishes age over time?',
      a: 'We deliberately do not apply synthetic plastic lacquers. Our living metal surfaces breathe and react subtly to environmental humidity and touch, developing richer depth and distinctive character over the years.',
    },
    {
      q: 'Are NOCTRA fixtures compatible with smart home dimming?',
      a: 'Yes. Our integrated drivers support universal mains phase-cut dimming, 0-10V, and DALI architectural automation systems, allowing smooth flicker-free dimming down to 0.1% lumens.',
    },
    {
      q: 'Is this an actual commercially available product?',
      a: 'NOCTRA is an artistic open-source brand concept and frontend design study created to showcase high-fidelity web art direction, brutalist typography, and interactive e-commerce composition. No commercial purchases or financial transactions take place.',
    },
  ],
};
