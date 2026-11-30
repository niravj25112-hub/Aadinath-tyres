export type BrandId = 'mrf' | 'ceat' | 'yokohama' | 'goodyear' | 'jk' | 'bridgestone';

export interface BrandMeta {
  id: BrandId;
  name: string;
  tagline: string;
  specialty: string;
  vehicles: string[];
  accent: string;
  glowColor: string;
  bgTint: string;
  logoSrc: string;
  hasDarkBg?: boolean;
}

export const BRANDS_DATA: BrandMeta[] = [
  {
    id: 'mrf',
    name: 'MRF',
    tagline: 'Tyres with Muscle',
    specialty:
      'India’s #1 tyre brand — built tough for Indian highways, city roads, two-wheelers, and heavy-duty commercial vehicles.',
    vehicles: ['Cars & SUVs', 'Bikes & Scooters', 'Trucks & Tractors'],
    accent: '#E8162B',
    glowColor: 'rgba(232, 22, 43, 0.35)',
    bgTint: 'rgba(232, 22, 43, 0.08)',
    logoSrc: '/brands/mrf.png',
  },
  {
    id: 'ceat',
    name: 'CEAT',
    tagline: 'Born Tough, Grip Stronger',
    specialty:
      'Known for superior wet-road grip, puncture resistance, and long tread life across hatchbacks, sedans, SUVs, and bikes.',
    vehicles: ['Cars & SUVs', 'Bikes & Scooters', 'Commercial'],
    accent: '#1D4ED8',
    glowColor: 'rgba(29, 78, 216, 0.35)',
    bgTint: 'rgba(0, 91, 172, 0.08)',
    logoSrc: '/brands/ceat.png',
    hasDarkBg: true,
  },
  {
    id: 'yokohama',
    name: 'Yokohama',
    tagline: 'Japanese Precision & Performance',
    specialty:
      'Ultra-quiet cabin comfort, sharp cornering stability, and high-mileage BluEarth & Geolandar series for cars and SUVs.',
    vehicles: ['Premium Cars', 'SUVs & 4x4', 'Performance'],
    accent: '#D90429',
    glowColor: 'rgba(217, 4, 41, 0.32)',
    bgTint: 'rgba(217, 4, 41, 0.08)',
    logoSrc: '/brands/yokohama.png',
  },
  {
    id: 'goodyear',
    name: 'Goodyear',
    tagline: 'Engineered for Every Journey',
    specialty:
      'World-renowned Assurance & Wrangler series delivering hydroplaning safety, smooth ride quality, and dependable braking.',
    vehicles: ['Hatchbacks & Sedans', 'SUVs', 'Luxury Cars'],
    accent: '#003893',
    glowColor: 'rgba(0, 56, 147, 0.38)',
    bgTint: 'rgba(0, 56, 147, 0.08)',
    logoSrc: '/brands/goodyear.png',
    hasDarkBg: true,
  },
  {
    id: 'jk',
    name: 'JK Tyre',
    tagline: 'Total Control on Every Terrain',
    specialty:
      'Pioneers of radial technology in India — rugged Ranger & UX Royale tyres engineered for endurance and heavy loads.',
    vehicles: ['Cars & SUVs', 'Trucks & Buses', 'Farm & Tractors'],
    accent: '#EAB308',
    glowColor: 'rgba(234, 179, 8, 0.38)',
    bgTint: 'rgba(234, 179, 8, 0.1)',
    logoSrc: '/brands/jktyre.png',
  },
  {
    id: 'bridgestone',
    name: 'Bridgestone',
    tagline: 'Global Leader in Tyre Innovation',
    specialty:
      'World’s #1 tyre maker — Turanza, Ecopia, and Dueler tyres trusted for unmatched durability, fuel efficiency, and safety.',
    vehicles: ['Cars & Sedans', 'SUVs & Crossovers', 'Fleet & Trucks'],
    accent: '#E60012',
    glowColor: 'rgba(230, 0, 18, 0.32)',
    bgTint: 'rgba(230, 0, 18, 0.08)',
    logoSrc: '/brands/bridgestone.png',
  },
];
