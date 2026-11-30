import type { ReactNode } from 'react';

export type BrandId = 'mrf' | 'ceat' | 'yokohama' | 'goodyear' | 'jk' | 'bridgestone';

export interface BrandMeta {
  id: BrandId;
  name: string;
  tagline: string;
  specialty: string;
  vehicles: string[];
  accent: string;
  bgTint: string;
  logo: ReactNode;
  compactLogo: ReactNode;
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
    bgTint: 'rgba(232, 22, 43, 0.08)',
    logo: (
      <svg viewBox="0 0 220 68" className="h-12 w-auto" xmlns="http://www.w3.org/2000/svg" aria-label="MRF Logo">
        <rect x="2" y="6" width="216" height="56" rx="10" fill="#E8162B" />
        <path d="M14 54 L26 14 H196 L184 54 Z" fill="#111827" opacity="0.16" />
        <text
          x="110"
          y="46"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Inter, Arial Black, sans-serif"
          fontWeight="900"
          fontStyle="italic"
          fontSize="40"
          letterSpacing="4"
        >
          MRF
        </text>
        <rect x="24" y="53" width="172" height="3" rx="1.5" fill="#FFFFFF" opacity="0.85" />
      </svg>
    ),
    compactLogo: (
      <svg viewBox="0 0 96 44" className="h-7 w-auto" xmlns="http://www.w3.org/2000/svg" aria-label="MRF">
        <rect x="2" y="4" width="92" height="36" rx="7" fill="#E8162B" />
        <text
          x="48"
          y="30"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Inter, Arial Black, sans-serif"
          fontWeight="900"
          fontStyle="italic"
          fontSize="24"
          letterSpacing="2"
        >
          MRF
        </text>
      </svg>
    ),
  },
  {
    id: 'ceat',
    name: 'CEAT',
    tagline: 'Born Tough, Grip Stronger',
    specialty:
      'Known for superior wet-road grip, puncture resistance, and long tread life across hatchbacks, sedans, SUVs, and bikes.',
    vehicles: ['Cars & SUVs', 'Bikes & Scooters', 'Commercial'],
    accent: '#005BAC',
    bgTint: 'rgba(0, 91, 172, 0.08)',
    logo: (
      <svg viewBox="0 0 220 68" className="h-12 w-auto" xmlns="http://www.w3.org/2000/svg" aria-label="CEAT Logo">
        <rect x="2" y="6" width="216" height="56" rx="10" fill="#005BAC" />
        <path d="M10 14 Q110 2 210 14" stroke="#F97316" strokeWidth="4" fill="none" strokeLinecap="round" />
        <text
          x="110"
          y="46"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Inter, Arial Black, sans-serif"
          fontWeight="900"
          fontSize="36"
          letterSpacing="5"
        >
          CEAT
        </text>
        <circle cx="188" cy="24" r="5" fill="#F97316" />
      </svg>
    ),
    compactLogo: (
      <svg viewBox="0 0 96 44" className="h-7 w-auto" xmlns="http://www.w3.org/2000/svg" aria-label="CEAT">
        <rect x="2" y="4" width="92" height="36" rx="7" fill="#005BAC" />
        <path d="M10 10 Q48 3 86 10" stroke="#F97316" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <text
          x="48"
          y="30"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Inter, Arial Black, sans-serif"
          fontWeight="900"
          fontSize="21"
          letterSpacing="2"
        >
          CEAT
        </text>
      </svg>
    ),
  },
  {
    id: 'yokohama',
    name: 'Yokohama',
    tagline: 'Japanese Precision & Performance',
    specialty:
      'Ultra-quiet cabin comfort, sharp cornering stability, and high-mileage BluEarth & Geolandar series for cars and SUVs.',
    vehicles: ['Premium Cars', 'SUVs & 4x4', 'Performance'],
    accent: '#D90429',
    bgTint: 'rgba(217, 4, 41, 0.08)',
    logo: (
      <svg viewBox="0 0 240 68" className="h-12 w-auto" xmlns="http://www.w3.org/2000/svg" aria-label="Yokohama Logo">
        {/* Iconic triple-stripe Y mark */}
        <g transform="translate(8, 12)">
          <path d="M4 6 L18 24 L18 44 L26 44 L26 24 L40 6 L31 6 L22 18 L13 6 Z" fill="#D90429" />
          <path d="M12 6 L22 19 L32 6" stroke="#111827" strokeWidth="2" fill="none" />
        </g>
        <text
          x="144"
          y="42"
          textAnchor="middle"
          fill="#111827"
          fontFamily="Inter, Arial Black, sans-serif"
          fontWeight="900"
          fontSize="24"
          letterSpacing="1.5"
        >
          YOKOHAMA
        </text>
        <rect x="58" y="49" width="172" height="3" rx="1.5" fill="#D90429" />
      </svg>
    ),
    compactLogo: (
      <svg viewBox="0 0 112 44" className="h-7 w-auto" xmlns="http://www.w3.org/2000/svg" aria-label="Yokohama">
        <path d="M6 10 L14 21 L14 34 L19 34 L19 21 L27 10 L21 10 L16.5 17 L12 10 Z" fill="#D90429" />
        <text
          x="69"
          y="27"
          textAnchor="middle"
          fill="#0F1F3D"
          fontFamily="Inter, Arial Black, sans-serif"
          fontWeight="900"
          fontSize="12.5"
          letterSpacing="0.5"
        >
          YOKOHAMA
        </text>
      </svg>
    ),
  },
  {
    id: 'goodyear',
    name: 'Goodyear',
    tagline: 'Engineered for Every Journey',
    specialty:
      'World-renowned Assurance & Wrangler series delivering hydroplaning safety, smooth ride quality, and dependable braking.',
    vehicles: ['Hatchbacks & Sedans', 'SUVs', 'Luxury Cars'],
    accent: '#003893',
    bgTint: 'rgba(0, 56, 147, 0.08)',
    logo: (
      <svg viewBox="0 0 240 68" className="h-12 w-auto" xmlns="http://www.w3.org/2000/svg" aria-label="Goodyear Logo">
        <rect x="2" y="8" width="236" height="52" rx="10" fill="#003893" />
        {/* Stylized Wingfoot emblem */}
        <g transform="translate(106, 12)">
          <path d="M2 12 C12 2, 24 2, 32 8 C22 10, 18 14, 14 18 Z" fill="#FACC15" />
          <circle cx="14" cy="18" r="3" fill="#FACC15" />
        </g>
        <text
          x="120"
          y="49"
          textAnchor="middle"
          fill="#FACC15"
          fontFamily="Inter, Arial Black, sans-serif"
          fontWeight="900"
          fontSize="26"
          letterSpacing="3"
        >
          GOODYEAR
        </text>
      </svg>
    ),
    compactLogo: (
      <svg viewBox="0 0 112 44" className="h-7 w-auto" xmlns="http://www.w3.org/2000/svg" aria-label="Goodyear">
        <rect x="2" y="4" width="108" height="36" rx="7" fill="#003893" />
        <text
          x="56"
          y="27"
          textAnchor="middle"
          fill="#FACC15"
          fontFamily="Inter, Arial Black, sans-serif"
          fontWeight="900"
          fontSize="13.5"
          letterSpacing="1.5"
        >
          GOODYEAR
        </text>
      </svg>
    ),
  },
  {
    id: 'jk',
    name: 'JK Tyre',
    tagline: 'Total Control on Every Terrain',
    specialty:
      'Pioneers of radial technology in India — rugged Ranger & UX Royale tyres engineered for endurance and heavy loads.',
    vehicles: ['Cars & SUVs', 'Trucks & Buses', 'Farm & Tractors'],
    accent: '#C8102E',
    bgTint: 'rgba(200, 16, 46, 0.08)',
    logo: (
      <svg viewBox="0 0 220 68" className="h-12 w-auto" xmlns="http://www.w3.org/2000/svg" aria-label="JK Tyre Logo">
        <rect x="4" y="8" width="66" height="52" rx="10" fill="#C8102E" />
        <text
          x="37"
          y="45"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Inter, Arial Black, sans-serif"
          fontWeight="900"
          fontStyle="italic"
          fontSize="32"
        >
          JK
        </text>
        <text
          x="144"
          y="43"
          textAnchor="middle"
          fill="#0F1F3D"
          fontFamily="Inter, Arial Black, sans-serif"
          fontWeight="900"
          fontSize="30"
          letterSpacing="3"
        >
          TYRE
        </text>
        <rect x="82" y="49" width="124" height="4" rx="2" fill="#FACC15" />
      </svg>
    ),
    compactLogo: (
      <svg viewBox="0 0 100 44" className="h-7 w-auto" xmlns="http://www.w3.org/2000/svg" aria-label="JK Tyre">
        <rect x="4" y="6" width="36" height="32" rx="6" fill="#C8102E" />
        <text
          x="22"
          y="29"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Inter, Arial Black, sans-serif"
          fontWeight="900"
          fontStyle="italic"
          fontSize="19"
        >
          JK
        </text>
        <text
          x="70"
          y="28"
          textAnchor="middle"
          fill="#0F1F3D"
          fontFamily="Inter, Arial Black, sans-serif"
          fontWeight="900"
          fontSize="16"
          letterSpacing="1"
        >
          TYRE
        </text>
      </svg>
    ),
  },
  {
    id: 'bridgestone',
    name: 'Bridgestone',
    tagline: 'Global Leader in Tyre Innovation',
    specialty:
      'World’s #1 tyre maker — Turanza, Ecopia, and Dueler tyres trusted for unmatched durability, fuel efficiency, and safety.',
    vehicles: ['Cars & Sedans', 'SUVs & Crossovers', 'Fleet & Trucks'],
    accent: '#E60012',
    bgTint: 'rgba(230, 0, 18, 0.08)',
    logo: (
      <svg viewBox="0 0 250 68" className="h-12 w-auto" xmlns="http://www.w3.org/2000/svg" aria-label="Bridgestone Logo">
        {/* Stylized Red B Emblem */}
        <g transform="translate(6, 13)">
          <path d="M4 4 H26 C35 4 38 11 33 18 C39 22 38 36 26 36 H4 Z" fill="#111827" />
          <path d="M12 10 H24 C27 10 28 15 24 16 H12 Z" fill="#FFFFFF" />
          <path d="M12 22 H25 C28 22 29 29 24 30 H12 Z" fill="#FFFFFF" />
          <path d="M4 4 L16 4 L10 14 L4 14 Z" fill="#E60012" />
        </g>
        <text
          x="148"
          y="41"
          textAnchor="middle"
          fill="#111827"
          fontFamily="Inter, Arial Black, sans-serif"
          fontWeight="900"
          fontSize="21"
          letterSpacing="1"
        >
          BRIDGESTONE
        </text>
        <rect x="52" y="48" width="186" height="3" rx="1.5" fill="#E60012" />
      </svg>
    ),
    compactLogo: (
      <svg viewBox="0 0 116 44" className="h-7 w-auto" xmlns="http://www.w3.org/2000/svg" aria-label="Bridgestone">
        <rect x="3" y="9" width="22" height="24" rx="4" fill="#E60012" />
        <text
          x="14"
          y="27"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Inter, Arial Black, sans-serif"
          fontWeight="900"
          fontSize="16"
        >
          B
        </text>
        <text
          x="72"
          y="26"
          textAnchor="middle"
          fill="#0F1F3D"
          fontFamily="Inter, Arial Black, sans-serif"
          fontWeight="900"
          fontSize="10.5"
          letterSpacing="0.4"
        >
          BRIDGESTONE
        </text>
      </svg>
    ),
  },
];
