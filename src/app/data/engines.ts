export interface Engine {
  id: string;
  name: string;
  family: 'inline' | 'v' | 'w' | 'flat' | 'rotary' | 'special';
  cylinders: number;
  configuration: string;
  displacement: { min: number; max: number };
  horsepower: { min: number; max: number };
  torque: { min: number; max: number };
  fuelConsumption: { min: number; max: number };
  ratings: {
    power: number;
    efficiency: number;
    smoothness: number;
    reliability: number;
    sound: number;
    tuning: number;
  };
  description: string;
  parts: EnginePart[];
  cars: Car[];
}

export interface EnginePart {
  id: string;
  name: string;
  description: string;
  funFact: string;
}

export interface Car {
  name: string;
  yearRange: string;
  horsepower: number;
  category: 'muscle' | 'luxury' | 'performance-suv' | 'supercar' | 'sports-truck';
  priceRange: string;
}

export interface EngineFamily {
  id: string;
  name: string;
  icon: string;
  count: number;
  description: string;
}

export const engineFamilies: EngineFamily[] = [
  {
    id: 'inline',
    name: 'Inline',
    icon: '||',
    count: 4,
    description: 'Cylinders arranged in a straight line'
  },
  {
    id: 'v',
    name: 'V-Shape',
    icon: 'V',
    count: 4,
    description: 'Cylinders arranged in a V configuration'
  },
  {
    id: 'w',
    name: 'W-Shape',
    icon: 'W',
    count: 2,
    description: 'Compact high-cylinder configuration'
  },
  {
    id: 'flat',
    name: 'Flat / Boxer',
    icon: '—',
    count: 2,
    description: 'Horizontally opposed cylinders'
  },
  {
    id: 'rotary',
    name: 'Rotary',
    icon: '◯',
    count: 1,
    description: 'Wankel rotary design'
  },
  {
    id: 'special',
    name: 'Special',
    icon: '✦',
    count: 3,
    description: 'Unique and exotic configurations'
  }
];

const commonParts: EnginePart[] = [
  {
    id: 'pistons',
    name: 'Pistons',
    description: 'Convert combustion pressure into linear motion',
    funFact: 'Racing pistons can experience forces over 8,000 times gravity during peak RPM'
  },
  {
    id: 'crankshaft',
    name: 'Crankshaft',
    description: 'Converts piston linear motion into rotational power',
    funFact: 'A single crankshaft can weigh up to 50kg in large V12 engines'
  },
  {
    id: 'camshaft',
    name: 'Camshaft',
    description: 'Controls valve timing for optimal air/fuel mixture',
    funFact: 'Variable valve timing can increase power by 15-20% across the RPM range'
  },
  {
    id: 'turbocharger',
    name: 'Turbocharger',
    description: 'Uses exhaust gases to force more air into cylinders',
    funFact: 'Turbo impellers can spin at over 250,000 RPM'
  },
  {
    id: 'intake',
    name: 'Intake Manifold',
    description: 'Distributes air evenly to all cylinders',
    funFact: 'Manifold design can change power delivery by over 50 horsepower'
  },
  {
    id: 'exhaust',
    name: 'Exhaust Headers',
    description: 'Channels exhaust gases away from cylinders',
    funFact: 'Header tuning affects the engine\'s signature sound character'
  },
  {
    id: 'oil-pan',
    name: 'Oil Pan',
    description: 'Stores engine oil and houses the oil pump',
    funFact: 'Dry sump systems can add 15-25 HP by reducing oil windage losses'
  },
  {
    id: 'timing',
    name: 'Timing Chain',
    description: 'Synchronizes crankshaft and camshaft rotation',
    funFact: 'Timing chains can last 200,000+ miles, unlike belts that need replacement'
  }
];

export const engines: Engine[] = [
  {
    id: 'v8',
    name: 'V8',
    family: 'v',
    cylinders: 8,
    configuration: 'V-Shape · 8 Cylinders · 90°',
    displacement: { min: 4.0, max: 6.2 },
    horsepower: { min: 400, max: 760 },
    torque: { min: 500, max: 880 },
    fuelConsumption: { min: 13, max: 20 },
    ratings: {
      power: 8,
      efficiency: 4,
      smoothness: 7,
      reliability: 6,
      sound: 10,
      tuning: 8
    },
    description: 'Eight cylinders. Iconic sound. The engine that defined American muscle and still powers the world\'s fastest production trucks.',
    parts: commonParts,
    cars: [
      { name: 'Ford Mustang GT', yearRange: '2015-2024', horsepower: 460, category: 'muscle', priceRange: '$35,000 - $45,000' },
      { name: 'Chevrolet Corvette C8', yearRange: '2020-2024', horsepower: 495, category: 'supercar', priceRange: '$65,000 - $75,000' },
      { name: 'Dodge Challenger SRT Hellcat', yearRange: '2015-2024', horsepower: 717, category: 'muscle', priceRange: '$70,000 - $85,000' },
      { name: 'Mercedes-AMG GT', yearRange: '2016-2024', horsepower: 523, category: 'supercar', priceRange: '$120,000 - $160,000' },
      { name: 'BMW M5', yearRange: '2018-2024', horsepower: 617, category: 'luxury', priceRange: '$105,000 - $130,000' },
      { name: 'Range Rover Sport SVR', yearRange: '2018-2024', horsepower: 575, category: 'performance-suv', priceRange: '$115,000 - $130,000' },
      { name: 'Ford F-150 Raptor R', yearRange: '2023-2024', horsepower: 700, category: 'sports-truck', priceRange: '$109,000 - $120,000' }
    ]
  },
  {
    id: 'v6',
    name: 'V6',
    family: 'v',
    cylinders: 6,
    configuration: 'V-Shape · 6 Cylinders · 60°',
    displacement: { min: 2.5, max: 3.8 },
    horsepower: { min: 280, max: 505 },
    torque: { min: 350, max: 600 },
    fuelConsumption: { min: 9, max: 14 },
    ratings: {
      power: 6,
      efficiency: 6,
      smoothness: 7,
      reliability: 8,
      sound: 6,
      tuning: 7
    },
    description: 'The balanced workhorse. Compact V-configuration delivers strong power with better fuel economy than V8s.',
    parts: commonParts,
    cars: [
      { name: 'Honda Accord V6', yearRange: '2013-2017', horsepower: 278, category: 'luxury', priceRange: '$28,000 - $35,000' },
      { name: 'Nissan GT-R', yearRange: '2009-2024', horsepower: 565, category: 'supercar', priceRange: '$115,000 - $215,000' },
      { name: 'Ford F-150 EcoBoost', yearRange: '2017-2024', horsepower: 400, category: 'sports-truck', priceRange: '$45,000 - $60,000' },
      { name: 'Audi S4', yearRange: '2018-2024', horsepower: 349, category: 'luxury', priceRange: '$50,000 - $60,000' }
    ]
  },
  {
    id: 'v10',
    name: 'V10',
    family: 'v',
    cylinders: 10,
    configuration: 'V-Shape · 10 Cylinders · 90°',
    displacement: { min: 5.0, max: 8.4 },
    horsepower: { min: 500, max: 640 },
    torque: { min: 560, max: 875 },
    fuelConsumption: { min: 16, max: 25 },
    ratings: {
      power: 9,
      efficiency: 3,
      smoothness: 9,
      reliability: 5,
      sound: 10,
      tuning: 7
    },
    description: 'Exotic performance. High-revving theatrical engines found in supercars and special editions.',
    parts: commonParts,
    cars: [
      { name: 'Lamborghini Huracán', yearRange: '2014-2024', horsepower: 631, category: 'supercar', priceRange: '$250,000 - $320,000' },
      { name: 'Audi R8', yearRange: '2016-2024', horsepower: 562, category: 'supercar', priceRange: '$150,000 - $210,000' },
      { name: 'Dodge Viper', yearRange: '2013-2017', horsepower: 645, category: 'supercar', priceRange: '$90,000 - $150,000' }
    ]
  },
  {
    id: 'v12',
    name: 'V12',
    family: 'v',
    cylinders: 12,
    configuration: 'V-Shape · 12 Cylinders · 60°',
    displacement: { min: 5.5, max: 6.5 },
    horsepower: { min: 500, max: 830 },
    torque: { min: 620, max: 900 },
    fuelConsumption: { min: 17, max: 28 },
    ratings: {
      power: 9,
      efficiency: 2,
      smoothness: 10,
      reliability: 6,
      sound: 10,
      tuning: 6
    },
    description: 'Ultimate refinement. The pinnacle of naturally aspirated power with unmatched smoothness.',
    parts: commonParts,
    cars: [
      { name: 'Ferrari 812 Superfast', yearRange: '2017-2024', horsepower: 789, category: 'supercar', priceRange: '$340,000 - $400,000' },
      { name: 'Lamborghini Aventador', yearRange: '2011-2022', horsepower: 730, category: 'supercar', priceRange: '$400,000 - $550,000' },
      { name: 'Mercedes-Benz S600', yearRange: '2014-2020', horsepower: 523, category: 'luxury', priceRange: '$170,000 - $200,000' }
    ]
  },
  {
    id: 'inline-4',
    name: 'Inline-4',
    family: 'inline',
    cylinders: 4,
    configuration: 'Inline · 4 Cylinders · 0°',
    displacement: { min: 1.5, max: 2.5 },
    horsepower: { min: 150, max: 416 },
    torque: { min: 180, max: 500 },
    fuelConsumption: { min: 6, max: 11 },
    ratings: {
      power: 5,
      efficiency: 8,
      smoothness: 6,
      reliability: 9,
      sound: 5,
      tuning: 9
    },
    description: 'Compact and efficient. The world\'s most popular engine layout, now producing supercar levels of power.',
    parts: commonParts,
    cars: [
      { name: 'Honda Civic Type R', yearRange: '2017-2024', horsepower: 315, category: 'muscle', priceRange: '$43,000 - $50,000' },
      { name: 'Mercedes-AMG A45 S', yearRange: '2020-2024', horsepower: 416, category: 'luxury', priceRange: '$55,000 - $65,000' },
      { name: 'Toyota GR Corolla', yearRange: '2023-2024', horsepower: 300, category: 'muscle', priceRange: '$36,000 - $45,000' }
    ]
  },
  {
    id: 'inline-6',
    name: 'Inline-6',
    family: 'inline',
    cylinders: 6,
    configuration: 'Inline · 6 Cylinders · 0°',
    displacement: { min: 2.5, max: 3.0 },
    horsepower: { min: 320, max: 503 },
    torque: { min: 450, max: 650 },
    fuelConsumption: { min: 8, max: 13 },
    ratings: {
      power: 7,
      efficiency: 7,
      smoothness: 9,
      reliability: 8,
      sound: 8,
      tuning: 8
    },
    description: 'Perfect balance. Naturally smooth with inherent vibration cancellation and legendary tuning potential.',
    parts: commonParts,
    cars: [
      { name: 'BMW M340i', yearRange: '2020-2024', horsepower: 382, category: 'luxury', priceRange: '$55,000 - $65,000' },
      { name: 'Toyota Supra', yearRange: '2020-2024', horsepower: 382, category: 'supercar', priceRange: '$45,000 - $65,000' },
      { name: 'Mercedes-Benz S500', yearRange: '2021-2024', horsepower: 429, category: 'luxury', priceRange: '$110,000 - $130,000' }
    ]
  },
  {
    id: 'flat-4',
    name: 'Flat-4',
    family: 'flat',
    cylinders: 4,
    configuration: 'Flat / Boxer · 4 Cylinders · 180°',
    displacement: { min: 2.0, max: 2.5 },
    horsepower: { min: 152, max: 228 },
    torque: { min: 196, max: 249 },
    fuelConsumption: { min: 7, max: 10 },
    ratings: {
      power: 5,
      efficiency: 7,
      smoothness: 8,
      reliability: 9,
      sound: 7,
      tuning: 8
    },
    description: 'Low center of gravity. Horizontally opposed design perfect for handling and balance.',
    parts: commonParts,
    cars: [
      { name: 'Subaru WRX', yearRange: '2015-2024', horsepower: 271, category: 'muscle', priceRange: '$30,000 - $38,000' },
      { name: 'Subaru BRZ', yearRange: '2022-2024', horsepower: 228, category: 'muscle', priceRange: '$29,000 - $32,000' },
      { name: 'Porsche 718 Boxster', yearRange: '2017-2024', horsepower: 300, category: 'supercar', priceRange: '$65,000 - $85,000' }
    ]
  },
  {
    id: 'flat-6',
    name: 'Flat-6',
    family: 'flat',
    cylinders: 6,
    configuration: 'Flat / Boxer · 6 Cylinders · 180°',
    displacement: { min: 3.0, max: 4.0 },
    horsepower: { min: 370, max: 520 },
    torque: { min: 430, max: 523 },
    fuelConsumption: { min: 10, max: 15 },
    ratings: {
      power: 8,
      efficiency: 6,
      smoothness: 9,
      reliability: 8,
      sound: 10,
      tuning: 9
    },
    description: 'Porsche\'s signature. Rear-mounted boxer configuration delivers unmistakable character and performance.',
    parts: commonParts,
    cars: [
      { name: 'Porsche 911 Carrera', yearRange: '2019-2024', horsepower: 379, category: 'supercar', priceRange: '$106,000 - $130,000' },
      { name: 'Porsche 911 GT3', yearRange: '2022-2024', horsepower: 502, category: 'supercar', priceRange: '$220,000 - $250,000' },
      { name: 'Porsche 911 Turbo S', yearRange: '2021-2024', horsepower: 640, category: 'supercar', priceRange: '$230,000 - $260,000' }
    ]
  },
  {
    id: 'rotary',
    name: 'Rotary',
    family: 'rotary',
    cylinders: 0,
    configuration: 'Wankel Rotary · 2 Rotors',
    displacement: { min: 1.3, max: 1.3 },
    horsepower: { min: 228, max: 276 },
    torque: { min: 211, max: 231 },
    fuelConsumption: { min: 12, max: 18 },
    ratings: {
      power: 6,
      efficiency: 4,
      smoothness: 9,
      reliability: 5,
      sound: 10,
      tuning: 10
    },
    description: 'Mazda\'s revolutionary design. No pistons, just spinning rotors creating a unique high-RPM scream.',
    parts: [
      {
        id: 'rotor',
        name: 'Rotors',
        description: 'Triangular rotors spin eccentrically inside housing',
        funFact: 'Rotors spin at 1/3 crankshaft speed, yet produce power on every rotation'
      },
      {
        id: 'eccentric-shaft',
        name: 'Eccentric Shaft',
        description: 'Transmits rotor motion to output power',
        funFact: 'One of the smoothest engine designs ever created'
      },
      {
        id: 'apex-seals',
        name: 'Apex Seals',
        description: 'Critical seals at rotor tips maintain compression',
        funFact: 'Apex seal failure is the most common rotary engine issue'
      },
      {
        id: 'housing',
        name: 'Rotor Housing',
        description: 'Epitrochoidal chamber where combustion occurs',
        funFact: 'Housing must withstand extreme thermal cycling'
      }
    ],
    cars: [
      { name: 'Mazda RX-7 FD', yearRange: '1992-2002', horsepower: 276, category: 'supercar', priceRange: '$30,000 - $70,000' },
      { name: 'Mazda RX-8', yearRange: '2003-2012', horsepower: 228, category: 'muscle', priceRange: '$8,000 - $18,000' }
    ]
  },
  {
    id: 'w12',
    name: 'W12',
    family: 'w',
    cylinders: 12,
    configuration: 'W-Shape · 12 Cylinders · Compact',
    displacement: { min: 6.0, max: 6.0 },
    horsepower: { min: 582, max: 659 },
    torque: { min: 664, max: 900 },
    fuelConsumption: { min: 18, max: 24 },
    ratings: {
      power: 9,
      efficiency: 3,
      smoothness: 10,
      reliability: 7,
      sound: 9,
      tuning: 5
    },
    description: 'Volkswagen Group\'s masterpiece. Four rows of three cylinders create unprecedented smoothness.',
    parts: commonParts,
    cars: [
      { name: 'Bentley Continental GT', yearRange: '2003-2024', horsepower: 626, category: 'luxury', priceRange: '$230,000 - $280,000' },
      { name: 'Bentley Flying Spur', yearRange: '2014-2024', horsepower: 626, category: 'luxury', priceRange: '$215,000 - $250,000' }
    ]
  },
  {
    id: 'w16',
    name: 'W16',
    family: 'w',
    cylinders: 16,
    configuration: 'W-Shape · 16 Cylinders · Quad-Turbo',
    displacement: { min: 8.0, max: 8.0 },
    horsepower: { min: 1479, max: 1600 },
    torque: { min: 1600, max: 1600 },
    fuelConsumption: { min: 25, max: 35 },
    ratings: {
      power: 10,
      efficiency: 1,
      smoothness: 10,
      reliability: 6,
      sound: 9,
      tuning: 3
    },
    description: 'Bugatti\'s ultimate creation. Four turbos, sixteen cylinders, redefining what\'s possible.',
    parts: commonParts,
    cars: [
      { name: 'Bugatti Veyron', yearRange: '2005-2015', horsepower: 1200, category: 'supercar', priceRange: '$1,500,000 - $2,500,000' },
      { name: 'Bugatti Chiron', yearRange: '2016-2024', horsepower: 1479, category: 'supercar', priceRange: '$3,000,000 - $4,000,000' }
    ]
  }
];

export const glossaryTerms = [
  {
    letter: 'A',
    terms: [
      { term: 'Air-Fuel Ratio', definition: 'The proportion of air to fuel in the combustion mixture. Optimal ratio is 14.7:1 for gasoline.', engines: ['v8', 'v6'] },
      { term: 'Apex Seals', definition: 'Critical sealing components in rotary engines located at rotor tips.', engines: ['rotary'] }
    ]
  },
  {
    letter: 'B',
    terms: [
      { term: 'Bore', definition: 'The diameter of each cylinder, measured in millimeters or inches.', engines: ['v8', 'inline-4'] },
      { term: 'Boxer Engine', definition: 'Flat engine configuration with horizontally opposed cylinders.', engines: ['flat-4', 'flat-6'] }
    ]
  },
  {
    letter: 'C',
    terms: [
      { term: 'Compression Ratio', definition: 'Ratio of cylinder volume at bottom vs. top of piston stroke. Higher = more power.', engines: ['v8', 'v6'] },
      { term: 'Crankshaft', definition: 'Converts reciprocating piston motion into rotational motion.', engines: ['v8', 'inline-6'] }
    ]
  },
  {
    letter: 'D',
    terms: [
      { term: 'Displacement', definition: 'Total volume of all cylinders, typically measured in liters or cubic inches.', engines: ['v8', 'v12'] },
      { term: 'DOHC', definition: 'Double Overhead Camshaft - two camshafts per cylinder bank for better valve control.', engines: ['v6', 'inline-4'] }
    ]
  },
  {
    letter: 'E',
    terms: [
      { term: 'Eccentric Shaft', definition: 'Central shaft in rotary engines that converts rotor motion to output power.', engines: ['rotary'] },
      { term: 'EFI', definition: 'Electronic Fuel Injection - computer-controlled fuel delivery system.', engines: ['v8', 'inline-4'] }
    ]
  },
  {
    letter: 'F',
    terms: [
      { term: 'Flat Plane Crank', definition: 'Crankshaft design where connecting rods are 180° apart, creating unique exhaust note.', engines: ['v8'] },
      { term: 'Forced Induction', definition: 'Using turbocharger or supercharger to compress intake air for more power.', engines: ['v6', 'inline-4'] }
    ]
  },
  {
    letter: 'R',
    terms: [
      { term: 'Redline', definition: 'Maximum safe engine RPM before potential damage occurs.', engines: ['v8', 'rotary'] },
      { term: 'Rotor', definition: 'Triangular component in Wankel rotary engines that replaces traditional pistons.', engines: ['rotary'] }
    ]
  },
  {
    letter: 'T',
    terms: [
      { term: 'Torque', definition: 'Rotational force measured in Newton-meters or pound-feet.', engines: ['v8', 'v12'] },
      { term: 'Turbocharger', definition: 'Exhaust-driven forced induction device that compresses intake air.', engines: ['v6', 'inline-4'] }
    ]
  },
  {
    letter: 'V',
    terms: [
      { term: 'Valve Train', definition: 'System of components controlling intake and exhaust valve operation.', engines: ['v8', 'inline-6'] },
      { term: 'VVT', definition: 'Variable Valve Timing - adjusts valve timing based on engine load and RPM.', engines: ['v6', 'inline-4'] }
    ]
  }
];
