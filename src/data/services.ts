import type { ServiceItem } from '../types';

export interface DetailedServiceItem extends ServiceItem {
  details: string[];
}

export const servicesData: DetailedServiceItem[] = [
  {
    id: 'tyre-fitting',
    title: 'Tyre fitting',
    description: 'The right tyres, fitted with care. Get back on the road with a fresh start.',
    iconName: 'disc',
    details: [
      'Safe machine-assisted mounting without damaging alloy rims',
      'New tubeless valve inspection and bead sealing check',
      'Proper torque tightening and final air-pressure calibration',
    ],
  },
  {
    id: 'wheel-balancing',
    title: 'Wheel balancing',
    description: 'Less vibration. A smoother drive. Bring balance back to every journey.',
    iconName: 'gauge',
    details: [
      'Digital spin balancing to eliminate steering-wheel wobble at highway speeds',
      'Protects suspension components and prevents uneven tread cupping',
      'Recommended every 5,000–7,000 km or whenever fitting new tyres',
    ],
  },
  {
    id: 'wheel-alignment',
    title: 'Wheel alignment',
    description: 'Keep things straight. Help your tyres wear evenly and your car track correctly.',
    iconName: 'move-horizontal',
    details: [
      'Precision camber, caster, and toe adjustments to factory specs',
      'Fixes vehicle pulling to one side and off-centre steering',
      'Extends overall tyre lifespan and improves fuel efficiency',
    ],
  },
  {
    id: 'puncture-repair',
    title: 'Puncture & tubeless repair',
    description: 'Quick, reliable repairs that seal properly so you don’t lose pressure mid-trip.',
    iconName: 'wrench',
    details: [
      'Clean mushroom-plug and patch repairs for tubeless tyres',
      'Thorough sidewall and bead leak check before you roll out',
      'Fast turnaround for cars, bikes, and commercial vehicles',
    ],
  },
  {
    id: 'tyre-rotation',
    title: 'Tyre rotation & checks',
    description: 'A little attention goes a long way. Know where you stand before you drive.',
    iconName: 'scan-search',
    details: [
      'Tread depth inspection and uneven-wear diagnosis',
      'Front-to-rear rotation to balance wear across all four wheels',
      'Honest advice on whether you need a repair, rotation, or replacement',
    ],
  },
  {
    id: 'nitrogen-air',
    title: 'Air & nitrogen inflation',
    description: 'Consistent tyre pressure for cooler running, better grip, and fewer top-ups.',
    iconName: 'wind',
    details: [
      'Accurate digital pressure gauge calibration for every wheel',
      'Reduces pressure loss over time and keeps tyres cooler on long drives',
      'Includes spare wheel pressure check on request',
    ],
  },
];
