/**
 * Single source of truth for every car fact on the site. Add new facts by
 * pushing into a section's `facts` array, or add a whole new section to
 * `sections` — the page renders both without any other code changes.
 */

export interface Fact {
  label: string;
  value: string;
  note?: string;
}

export interface Section {
  id: string;
  title: string;
  description?: string;
  facts: Fact[];
}

export interface ColorOption {
  role: 'exterior' | 'interior';
  name: string;
  hex: string;
  photo?: string;
}

export interface ImageCredit {
  src: string;
  alt: string;
  credit?: string;
}

export const car = {
  make: 'Xpeng',
  model: 'L03',
  trim: 'AWD Performance Ultra',
  tagline: 'Dual-motor AWD. 285 kW. Zero compromise.',
  ownerNote: 'European delivery arriving late September–Q4 2026.',
  intro:
    "The XPeng MONA L03 AWD Performance Ultra is a high-performance, AI-driven mid-size coupe SUV. Designed under former Ferrari design chief JuanMa Lopez, the L03 blends an ultra-low aerodynamic fastback silhouette with XPeng's end-to-end neural network architecture.",

  images: {
    background: {
      src: '/images/xpeng-l03-research-hero-street.jpg',
      alt: 'Xpeng L03 low-angle front three-quarter view on a sunny street, purple colorway',
    },
    heroExterior: {
      src: '/images/xpeng-l03-hero-sunset-rear.jpg',
      alt: 'Xpeng L03 rear three-quarter view at sunset, badge and plate visible',
      credit: 'Image: CarsGuide',
    },
    interior: {
      src: '/images/xpeng-l03-interior-light-gray.jpg',
      alt: 'Xpeng L03 light gray interior, cabin view',
      credit: 'Image: Xpeng Motors',
    },
  } satisfies Record<string, ImageCredit>,

  colors: [
    {
      role: 'exterior',
      name: 'Phantom Purple',
      hex: '#4a3564',
      photo: '/images/xpeng-l03-exterior-colorway-track.webp',
    },
    {
      role: 'interior',
      name: 'Light Gray',
      hex: '#c7c5c2',
      photo: '/images/xpeng-l03-interior-cabin-wide.jpg',
    },
  ] satisfies ColorOption[],

  heroStats: [
    { label: 'Power', value: '285 kW', note: '388 hp' },
    { label: 'Torque', value: '431 Nm' },
    { label: '0–100 km/h', value: '4.5 s' },
    { label: 'Range (WLTP)', value: '440 km', note: '274 mi' },
  ] satisfies Fact[],

  sections: [
    {
      id: 'performance',
      title: 'Performance',
      description: 'Dual-motor all-wheel drive tuned for the Performance Ultra trim.',
      facts: [
        { label: 'Power output', value: '285 kW / 388 hp combined' },
        { label: 'Torque', value: '431 Nm' },
        { label: 'Drivetrain', value: 'Dual-motor AWD', note: 'Automatic timely 4WD' },
        { label: '0–100 km/h', value: '4.5 s' },
        {
          label: 'Drive modes',
          value: 'Energy Saving, Comfort, Sport, Personalization',
          note: 'Plus Snow and Wetland special-surface modes',
        },
      ],
    },
    {
      id: 'battery',
      title: 'Battery & Charging',
      description: 'High-density LFP pack with fast 3C charging for long-distance driving.',
      facts: [
        { label: 'Battery capacity', value: '71.2 kWh LFP', note: 'CALB-supplied cells' },
        { label: 'Range (WLTP)', value: '440 km', note: '274 mi' },
        {
          label: 'DC fast charging',
          value: 'Up to 236 kW peak',
          note: '10–80% in roughly 18–20 minutes (3C)',
        },
        { label: 'Vehicle-to-load (V2L)', value: '6 kW', note: 'Power external devices from the car' },
      ],
    },
    {
      id: 'design',
      title: 'Design & Dimensions',
      description:
        'A coupe-SUV fastback silhouette by JuanMa Lopez (previously Ferrari Head of Exterior Design).',
      facts: [
        { label: 'Drag coefficient', value: '0.228 Cd', note: 'Includes an active grille shutter' },
        {
          label: 'Dimensions (L×W×H)',
          value: '4,650 × 1,920 × 1,600 mm',
          note: 'Wheelbase 2,850 mm · 5 seats',
        },
        { label: 'Curb weight', value: '2,060 kg', note: 'Max gross mass 2,565 kg (manual)' },
        { label: 'Turning circle', value: '10.5 m' },
        {
          label: 'Wheels',
          value: '18" standard · 20" Black Edition optional',
          note: '225/60 R18 standard; 245/45 R20 on the optional 20" (Ultra only)',
        },
        {
          label: 'Towing capacity',
          value: '1,500 kg braked / 750 kg unbraked',
          note: '75 kg tongue load; Trailer Mode mandatory when towing',
        },
        {
          label: 'Panoramic roof',
          value: 'Dual-layer silver-coated glass',
          note: 'Blocks ~99.9% of UV',
        },
      ],
    },
    {
      id: 'technology',
      title: 'Technology & ADAS',
      description: "Self-developed compute and XPeng's end-to-end VLA 2.0 driving stack.",
      facts: [
        {
          label: 'Compute platform',
          value: 'XPeng Turing AI chip (self-developed)',
          note: 'Max: 1 chip / 750 TOPS · Ultra SE: 2 / 1,500 TOPS · Ultra AWD: 3 / 2,250 TOPS (2 ADAS + 1 cabin)',
        },
        {
          label: 'ADAS software',
          value: 'NGP / XNGP on VLA 2.0',
          note: '<80 ms response, camera-only; trained on roughly 100M driving clips',
        },
        {
          label: 'VLA 2.0 Europe rollout',
          value: 'Q1 2027, Performance Ultra first',
          note: 'City + Highway NGP at Level 2+ capability',
        },
        {
          label: 'Sensors',
          value: '11 cameras + 12 ultrasonic sensors + radar',
          note: 'No lidar or HD maps; includes 2 high-resolution front binocular cameras',
        },
        {
          label: 'Parking assist (XPILOT)',
          value: 'Memory parking, auto-park, remote summon',
          note: 'Also reverse tracking and dead-end unparking assist',
        },
        {
          label: 'Cockpit software',
          value: 'XOS 6 (Global Intelligent Cockpit)',
          note: 'MediaTek MT8676; 15.6" 2.5K touchscreen + 26.8" head-up display',
        },
        {
          label: 'OTA updates',
          value: 'Over Wi-Fi / 4G',
        },
        {
          label: 'VLA 2.0 licensing',
          value: 'Volkswagen — first Western OEM',
          note: 'Licenses VLA 2.0 together with the Turing chip',
        },
      ],
    },
    {
      id: 'practicality',
      title: 'Practicality & Comfort',
      description: 'Everyday livability details.',
      facts: [
        {
          label: 'Cargo & frunk',
          value: '367–539 L rear / 44–102 L frunk',
          note: 'Range reflects differing measurement methods across outlets',
        },
        {
          label: 'Interior comfort',
          value: '14-point "Cloud-Comfort" massage front seats',
          note: 'Ultra exclusive; dual 50 W wireless charging pads',
        },
        {
          label: 'Audio system',
          value: '20-speaker 7.1.4 spatial audio (18+2)',
          note: 'Ultra; lower trims get 9 speakers',
        },
        {
          label: 'Heated windshield',
          value: 'ADAS camera area only',
          note: 'Performance Ultra exclusive',
        },
        { label: 'Flat-bed sleep mode', value: 'Yes' },
        { label: 'Under-seat storage', value: '10 L' },
        { label: 'Door handles', value: 'Manual, freeze-proof' },
      ],
    },
    {
      id: 'availability',
      title: 'Availability',
      description: 'Rollout across markets.',
      facts: [
        {
          label: 'Markets',
          value: '65 countries/regions at launch',
          note: 'Europe, China, Australia, New Zealand, Thailand, Philippines',
        },
        {
          label: 'European deliveries',
          value: 'From October 2026',
          note: 'France first (3 Oct); UK launch targeted for 2027',
        },
      ],
    },
  ] satisfies Section[],
};

export type Car = typeof car;
