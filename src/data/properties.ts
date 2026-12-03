export type JaipurLocality =
  | 'Vaishali Nagar'
  | 'Mansarovar'
  | 'Jagatpura'
  | 'Malviya Nagar'
  | 'Tonk Road'
  | 'C-Scheme'
  | 'Bani Park'
  | 'Sodala'
  | 'Ajmer Road'
  | 'Sitapura';

export type PropertyType =
  | 'Apartment'
  | 'Villa'
  | 'Plot'
  | 'Penthouse'
  | 'Builder Floor';

export type MoodTag =
  | 'High Yield'
  | 'Family Calm'
  | 'Luxury Heritage'
  | 'Fast Growth'
  | 'Starter Budget';

export interface PriceTrendPoint {
  year: string;
  pricePerSqFt: number;
}

export interface AmenityItem {
  name: string;
  category: 'Transit' | 'Healthcare' | 'Education' | 'Retail & Business';
  distance: string;
}

export interface PropertyRecord {
  id: string;
  title: string;
  locality: JaipurLocality;
  microLocation: string;
  propertyType: PropertyType;
  bhk: 1 | 2 | 3 | 4 | 5;
  price: number;
  areaSqFt: number;
  monthlyRent: number;
  trend5YrCagr: number;
  connectivityScore: number; // Out of 30
  imageUrl: string;
  summary: string;
  moodTags: MoodTag[];
  priceHistory: PriceTrendPoint[];
  amenities: AmenityItem[];
  pros: string[];
  risks: string[];
}

export interface PropertyMetrics extends PropertyRecord {
  pricePerSqFt: number;
  annualRent: number;
  rentalYield: number;
  yieldPoints: number;
  growthPoints: number;
  investmentScore: number;
}

export interface LocalitySnapshot {
  locality: JaipurLocality;
  propertyCount: number;
  avgYield: number;
  avgPricePerSqFt: number;
  avgMonthlyRent: number;
  avgCagr: number;
  avgScore: number;
}

export const SAMPLE_DATA_LABEL = 'Illustrative sample data';

export const JAIPUR_LOCALITIES: JaipurLocality[] = [
  'Vaishali Nagar',
  'Mansarovar',
  'Jagatpura',
  'Malviya Nagar',
  'Tonk Road',
  'C-Scheme',
  'Bani Park',
  'Sodala',
  'Ajmer Road',
  'Sitapura',
];

export const PROPERTY_TYPES: PropertyType[] = [
  'Apartment',
  'Villa',
  'Plot',
  'Penthouse',
  'Builder Floor',
];

const LOCALITY_IMAGES: Record<PropertyType, string[]> = {
  Apartment: [
    '/src/assets/images/prop_mansarovar_apartment_1796323274645.jpg',
    '/src/assets/images/prop_tonk_road_studio_1796323276118.jpg',
  ],
  Villa: [
    '/src/assets/images/prop_jagatpura_villa_1796323275299.jpg',
    '/src/assets/images/prop_vaishali_duplex_1796323276044.jpg',
  ],
  Plot: [
    '/src/assets/images/prop_jagatpura_villa_1796323275299.jpg',
    '/src/assets/images/prop_vaishali_residence_1796323274799.jpg',
  ],
  Penthouse: [
    '/src/assets/images/prop_malviya_penthouse_1796323275723.jpg',
    '/src/assets/images/prop_vaishali_duplex_1796323276044.jpg',
  ],
  'Builder Floor': [
    '/src/assets/images/prop_vaishali_residence_1796323274799.jpg',
    '/src/assets/images/prop_mansarovar_apartment_1796323274645.jpg',
  ],
};

interface LocalityProfile {
  baseRate: number; // 2026 ₹/sq ft baseline
  yieldBase: number; // % gross yield baseline
  cagrBase: number;
  connectivityBase: number;
  microSpots: string[];
  landmarks: Array<{ name: string; category: AmenityItem['category']; distance: string }>;
  proNote: string;
  riskNote: string;
}

const LOCALITY_PROFILES: Record<JaipurLocality, LocalityProfile> = {
  'Vaishali Nagar': {
    baseRate: 5600,
    yieldBase: 4.35,
    cagrBase: 8.1,
    connectivityBase: 26,
    microSpots: ['Amrapali Circle', 'Gandhi Path West', 'Chitrakoot Marg', 'Queens Road'],
    landmarks: [
      { name: 'Amrapali Retail Plaza', category: 'Retail & Business', distance: '0.7 km' },
      { name: 'Shalby Multispeciality Hospital', category: 'Healthcare', distance: '2.1 km' },
      { name: 'Jayshree Periwal High School', category: 'Education', distance: '2.6 km' },
      { name: 'Shyam Nagar Metro Station', category: 'Transit', distance: '3.9 km' },
    ],
    proNote: 'Established West Jaipur social infrastructure sustains steady family leasing.',
    riskNote: 'Peak evening traffic bottlenecks along Queens Road and Amrapali Circle.',
  },
  Mansarovar: {
    baseRate: 4650,
    yieldBase: 4.85,
    cagrBase: 8.5,
    connectivityBase: 27,
    microSpots: ['New Sanganer Road', 'Mansarovar Extension', 'Patrakar Colony', 'Shipra Path'],
    landmarks: [
      { name: 'Mansarovar Metro Terminal', category: 'Transit', distance: '1.2 km' },
      { name: 'City Park Mansarovar', category: 'Retail & Business', distance: '1.5 km' },
      { name: 'Metro Mass Hospital', category: 'Healthcare', distance: '1.9 km' },
      { name: 'IIS University Campus', category: 'Education', distance: '2.3 km' },
    ],
    proNote: 'Metro terminal proximity attracts dependable working-professional tenants.',
    riskNote: 'High mid-segment inventory supply caps aggressive near-term rent hikes.',
  },
  Jagatpura: {
    baseRate: 5100,
    yieldBase: 4.2,
    cagrBase: 9.4,
    connectivityBase: 23,
    microSpots: ['Mahal Road', 'Ramnagariya', 'Goner Road Belt', 'Model Town'],
    landmarks: [
      { name: 'Bombay Hospital Jaipur', category: 'Healthcare', distance: '2.0 km' },
      { name: 'Mahal Road High Street', category: 'Retail & Business', distance: '1.1 km' },
      { name: 'JECRC & Poornima Campuses', category: 'Education', distance: '3.2 km' },
      { name: 'Jaipur International Airport', category: 'Transit', distance: '6.1 km' },
    ],
    proNote: 'Fast-expanding East corridor delivering strong 5-year capital appreciation.',
    riskNote: 'Selective micro-pockets still await full civic drainage and streetlighting upgrades.',
  },
  'Malviya Nagar': {
    baseRate: 6850,
    yieldBase: 4.45,
    cagrBase: 7.7,
    connectivityBase: 28,
    microSpots: ['JLN Marg Pocket', 'Sector 4 Block', 'Gaurav Tower Enclave', 'Calgiri Marg'],
    landmarks: [
      { name: 'World Trade Park & GT Central', category: 'Retail & Business', distance: '1.2 km' },
      { name: 'Fortis Escorts Hospital', category: 'Healthcare', distance: '1.8 km' },
      { name: 'MNIT Jaipur Campus', category: 'Education', distance: '2.4 km' },
      { name: 'Jaipur International Airport', category: 'Transit', distance: '4.3 km' },
    ],
    proNote: 'Blue-chip JLN Marg connectivity keeps executive occupancy consistently high.',
    riskNote: 'Premium entry ticket compresses starting yield compared to peripheral belts.',
  },
  'Tonk Road': {
    baseRate: 4950,
    yieldBase: 5.25,
    cagrBase: 8.7,
    connectivityBase: 25,
    microSpots: ['Durgapura Spine', 'Airport Link', 'Sanganer Crossing', 'Pratap Nagar Border'],
    landmarks: [
      { name: 'Jaipur International Airport', category: 'Transit', distance: '3.1 km' },
      { name: 'Eternal Heart Care Centre', category: 'Healthcare', distance: '2.8 km' },
      { name: 'Sitapura IT & Industrial Belt', category: 'Retail & Business', distance: '4.6 km' },
      { name: 'Durgapura Railway Station', category: 'Transit', distance: '2.9 km' },
    ],
    proNote: 'Airport and commercial corridor drives portfolio-leading rental yield.',
    riskNote: 'Highway traffic noise on lower road-facing elevations.',
  },
  'C-Scheme': {
    baseRate: 9600,
    yieldBase: 3.65,
    cagrBase: 7.2,
    connectivityBase: 29,
    microSpots: ['Ashok Marg', 'Prithviraj Road', 'Bhagwan Das Road', 'Panch Batti Pocket'],
    landmarks: [
      { name: 'Central Park & Statue Circle', category: 'Retail & Business', distance: '0.8 km' },
      { name: 'SMS Hospital & Medical Hub', category: 'Healthcare', distance: '2.0 km' },
      { name: 'Maharani & St. Xavier’s Hub', category: 'Education', distance: '1.4 km' },
      { name: 'Civil Lines Metro Station', category: 'Transit', distance: '1.9 km' },
    ],
    proNote: 'Scarcity-protected central Jaipur address with resilient ultra-prime resale value.',
    riskNote: 'High acquisition cost keeps immediate gross rental yield conservative.',
  },
  'Bani Park': {
    baseRate: 6300,
    yieldBase: 4.1,
    cagrBase: 7.5,
    connectivityBase: 27,
    microSpots: ['Kanti Chandra Road', 'Collectorate Circle', 'Madho Singh Road', 'Sen Colony'],
    landmarks: [
      { name: 'Jaipur Junction Railway Hub', category: 'Transit', distance: '1.7 km' },
      { name: 'Sindhi Camp Metro & Transit', category: 'Transit', distance: '2.1 km' },
      { name: 'Kanti Chandra Boutique Street', category: 'Retail & Business', distance: '0.6 km' },
      { name: 'Santokba Durlabhji Hospital', category: 'Healthcare', distance: '3.4 km' },
    ],
    proNote: 'Tree-lined heritage avenue near transit hubs and boutique hospitality demand.',
    riskNote: 'Older parcel layouts can involve higher renovation and society upkeep costs.',
  },
  Sodala: {
    baseRate: 5300,
    yieldBase: 4.7,
    cagrBase: 8.2,
    connectivityBase: 28,
    microSpots: ['Swej Farm', 'Hawa Sadak', 'Vivek Vihar Metro', 'Ram Nagar Extension'],
    landmarks: [
      { name: 'Vivek Vihar Metro Station', category: 'Transit', distance: '0.8 km' },
      { name: 'Sodala Elevated Road Access', category: 'Transit', distance: '1.1 km' },
      { name: 'Neerja Modi Corridor', category: 'Education', distance: '3.0 km' },
      { name: '22 Godam Business Hub', category: 'Retail & Business', distance: '1.9 km' },
    ],
    proNote: 'Central metro corridor links West and Central Jaipur with fast tenant turnover.',
    riskNote: 'Dense neighbourhood streets limit private visitor parking in smaller blocks.',
  },
  'Ajmer Road': {
    baseRate: 4100,
    yieldBase: 4.65,
    cagrBase: 9.0,
    connectivityBase: 24,
    microSpots: ['Bhankrota Enclave', 'Kamla Nehru Nagar', 'Heerapura Belt', 'Mahindra SEZ Link'],
    landmarks: [
      { name: '200-Ft Bypass Interchange', category: 'Transit', distance: '1.6 km' },
      { name: 'Manipal Hospital Corridor', category: 'Healthcare', distance: '2.9 km' },
      { name: 'Delhi Public School Jaipur', category: 'Education', distance: '3.5 km' },
      { name: 'Elements Mall & Retail', category: 'Retail & Business', distance: '2.4 km' },
    ],
    proNote: 'Accessible entry pricing along the Delhi–Ajmer expressway appreciation arc.',
    riskNote: 'Longer commute to central walled-city offices during peak expressway hours.',
  },
  Sitapura: {
    baseRate: 3450,
    yieldBase: 5.55,
    cagrBase: 8.9,
    connectivityBase: 22,
    microSpots: ['Sitapura Phase II', 'JECC Convention Belt', 'Sanganer Sector', 'EPIP Zone'],
    landmarks: [
      { name: 'Sitapura EPIP & IT Park', category: 'Retail & Business', distance: '0.9 km' },
      { name: 'Mahatma Gandhi Hospital', category: 'Healthcare', distance: '2.2 km' },
      { name: 'JECC & Export Zone Hub', category: 'Retail & Business', distance: '1.8 km' },
      { name: 'Jaipur International Airport', category: 'Transit', distance: '7.4 km' },
    ],
    proNote: 'Strong workforce housing demand supports high yields on compact 1–2 BHK units.',
    riskNote: 'Industrial proximity appeals more to yield investors than luxury end-users.',
  },
};

const TITLE_ADJECTIVES = [
  'Gulabi',
  'Surya',
  'Motibagh',
  'Chandan',
  'Kesar',
  'Jharokha',
  'Padmavati',
  'Hawa',
  'Amaltas',
  'Marigold',
  'Rajwada',
  'Chandni',
  'Amber',
  'Rangoli',
  'Genda',
  'Noor',
  'Padmini',
  'Aavaas',
];

const TYPE_NOUNS: Record<PropertyType, string[]> = {
  Apartment: ['Residences', 'Enclave', 'Heights', 'Terraces'],
  Villa: ['Courtyard Villa', 'Haveli Villa', 'Verandah House', 'Garden Villa'],
  Plot: ['Corner Plot', 'Jharokha Parcel', 'Avenue Plot', 'Freehold Plot'],
  Penthouse: ['Sky Penthouse', 'Crown Pavilion', 'Dome Penthouse', 'Panorama Suite'],
  'Builder Floor': ['Builder Floor', 'Sunlit Floor', 'Sandstone Floor', 'Boutique Floor'],
};

// Mulberry32 deterministic PRNG so the 36-property Jaipur dataset is 100% reproducible
function createSeededRandom(seed: number) {
  let a = seed >>> 0;
  return function next(): number {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface BlueprintItem {
  locality: JaipurLocality;
  propertyType: PropertyType;
  bhk: 1 | 2 | 3 | 4 | 5;
  targetPrice: number;
}

const BLUEPRINT_36: BlueprintItem[] = [
  // Curated spread from ₹15 Lakh to ₹6.00 Crore across all 10 localities, 5 types, 1–5 BHK
  { locality: 'Sitapura', propertyType: 'Apartment', bhk: 1, targetPrice: 1500000 },
  { locality: 'Ajmer Road', propertyType: 'Plot', bhk: 1, targetPrice: 2100000 },
  { locality: 'Sitapura', propertyType: 'Builder Floor', bhk: 1, targetPrice: 2450000 },
  { locality: 'Mansarovar', propertyType: 'Apartment', bhk: 1, targetPrice: 2900000 },
  { locality: 'Tonk Road', propertyType: 'Apartment', bhk: 1, targetPrice: 3300000 },
  { locality: 'Ajmer Road', propertyType: 'Apartment', bhk: 2, targetPrice: 3850000 },
  { locality: 'Jagatpura', propertyType: 'Plot', bhk: 2, targetPrice: 4200000 },
  { locality: 'Sitapura', propertyType: 'Apartment', bhk: 2, targetPrice: 4400000 },
  { locality: 'Mansarovar', propertyType: 'Builder Floor', bhk: 2, targetPrice: 4950000 },
  { locality: 'Sodala', propertyType: 'Apartment', bhk: 2, targetPrice: 5400000 },
  { locality: 'Tonk Road', propertyType: 'Apartment', bhk: 2, targetPrice: 5900000 },
  { locality: 'Vaishali Nagar', propertyType: 'Apartment', bhk: 2, targetPrice: 6400000 },
  { locality: 'Bani Park', propertyType: 'Builder Floor', bhk: 2, targetPrice: 6850000 },
  { locality: 'Jagatpura', propertyType: 'Apartment', bhk: 3, targetPrice: 7300000 },
  { locality: 'Mansarovar', propertyType: 'Apartment', bhk: 3, targetPrice: 7850000 },
  { locality: 'Ajmer Road', propertyType: 'Villa', bhk: 3, targetPrice: 8400000 },
  { locality: 'Sodala', propertyType: 'Builder Floor', bhk: 3, targetPrice: 8900000 },
  { locality: 'Vaishali Nagar', propertyType: 'Builder Floor', bhk: 3, targetPrice: 9500000 },
  { locality: 'Tonk Road', propertyType: 'Builder Floor', bhk: 3, targetPrice: 10200000 },
  { locality: 'Malviya Nagar', propertyType: 'Apartment', bhk: 3, targetPrice: 11200000 },
  { locality: 'Jagatpura', propertyType: 'Villa', bhk: 3, targetPrice: 12400000 },
  { locality: 'Vaishali Nagar', propertyType: 'Villa', bhk: 3, targetPrice: 13800000 },
  { locality: 'Malviya Nagar', propertyType: 'Builder Floor', bhk: 3, targetPrice: 14900000 },
  { locality: 'Bani Park', propertyType: 'Apartment', bhk: 3, targetPrice: 16200000 },
  { locality: 'Tonk Road', propertyType: 'Villa', bhk: 4, targetPrice: 17800000 },
  { locality: 'Mansarovar', propertyType: 'Plot', bhk: 4, targetPrice: 19500000 },
  { locality: 'Jagatpura', propertyType: 'Villa', bhk: 4, targetPrice: 21500000 },
  { locality: 'Sodala', propertyType: 'Penthouse', bhk: 4, targetPrice: 23800000 },
  { locality: 'Vaishali Nagar', propertyType: 'Penthouse', bhk: 4, targetPrice: 26500000 },
  { locality: 'Malviya Nagar', propertyType: 'Penthouse', bhk: 4, targetPrice: 29500000 },
  { locality: 'C-Scheme', propertyType: 'Apartment', bhk: 3, targetPrice: 32500000 },
  { locality: 'Bani Park', propertyType: 'Villa', bhk: 4, targetPrice: 36500000 },
  { locality: 'C-Scheme', propertyType: 'Builder Floor', bhk: 4, targetPrice: 41000000 },
  { locality: 'Malviya Nagar', propertyType: 'Villa', bhk: 5, targetPrice: 46500000 },
  { locality: 'C-Scheme', propertyType: 'Penthouse', bhk: 5, targetPrice: 53000000 },
  { locality: 'C-Scheme', propertyType: 'Villa', bhk: 5, targetPrice: 60000000 },
];

export function computePropertyMetrics(prop: PropertyRecord): PropertyMetrics {
  const pricePerSqFt = Math.round(prop.price / prop.areaSqFt);
  const annualRent = prop.monthlyRent * 12;
  const rentalYield = Number(((annualRent / prop.price) * 100).toFixed(2));
  const yieldPoints = Number(Math.min(40, (rentalYield / 5.8) * 40).toFixed(1));
  const growthPoints = Number(Math.min(30, (prop.trend5YrCagr / 10) * 30).toFixed(1));
  const investmentScore = Math.round(yieldPoints + growthPoints + prop.connectivityScore);

  return {
    ...prop,
    pricePerSqFt,
    annualRent,
    rentalYield,
    yieldPoints,
    growthPoints,
    investmentScore,
  };
}

function generateSeededJaipurDataset(seed = 20261204): PropertyMetrics[] {
  const rng = createSeededRandom(seed);
  const usedTitles = new Set<string>();

  return BLUEPRINT_36.map((item, idx) => {
    const profile = LOCALITY_PROFILES[item.locality];
    const adj = TITLE_ADJECTIVES[(idx + Math.floor(rng() * 5)) % TITLE_ADJECTIVES.length];
    const nounList = TYPE_NOUNS[item.propertyType];
    const noun = nounList[(idx + Math.floor(rng() * nounList.length)) % nounList.length];
    let title = `${adj} ${noun}`;
    if (usedTitles.has(title)) {
      title = `${adj} ${item.locality.split(' ')[0]} ${noun}`;
    }
    usedTitles.add(title);

    const microSpot = profile.microSpots[idx % profile.microSpots.length];
    const price = item.targetPrice;

    // Derive realistic areaSqFt around locality baseRate (±10% seeded jitter)
    const rateMultiplier =
      item.propertyType === 'Penthouse'
        ? 1.14
        : item.propertyType === 'Villa'
          ? 1.08
          : item.propertyType === 'Plot'
            ? 0.86
            : 1;
    const rate2026 = Math.round(profile.baseRate * rateMultiplier * (0.93 + rng() * 0.14));
    const rawArea = Math.round(price / rate2026 / 10) * 10;
    const areaSqFt = Math.max(420, Math.min(6400, rawArea));
    const exactRate2026 = Math.round(price / areaSqFt);

    // Yield & monthly rent calibration
    const typeYieldAdj =
      item.propertyType === 'Apartment'
        ? 0.25
        : item.propertyType === 'Builder Floor'
          ? 0.12
          : item.propertyType === 'Plot'
            ? -0.9
            : item.propertyType === 'Penthouse'
              ? -0.35
              : -0.25;
    const targetYield = Math.max(
      2.35,
      Math.min(6.4, profile.yieldBase + typeYieldAdj + (rng() - 0.5) * 0.48)
    );
    const monthlyRent = Math.max(
      5500,
      Math.round(((price * (targetYield / 100)) / 12) / 500) * 500
    );

    const trend5YrCagr = Number(
      Math.max(6.4, Math.min(10.4, profile.cagrBase + (rng() - 0.45) * 1.1)).toFixed(1)
    );
    const connectivityScore = Math.max(
      19,
      Math.min(30, Math.round(profile.connectivityBase + (rng() - 0.5) * 3))
    );

    // Build 2022–2026 historical curve matching trend5YrCagr
    const growthFactor = 1 + trend5YrCagr / 100;
    const years = ['2022', '2023', '2024', '2025', '2026'];
    const priceHistory: PriceTrendPoint[] = years.map((year, yrIdx) => {
      const stepsBack = 4 - yrIdx;
      const rate =
        stepsBack === 0
          ? exactRate2026
          : Math.round(exactRate2026 / Math.pow(growthFactor, stepsBack));
      return { year, pricePerSqFt: rate };
    });

    const imageChoices = LOCALITY_IMAGES[item.propertyType];
    const imageUrl = imageChoices[idx % imageChoices.length];

    const computedYield = ((monthlyRent * 12) / price) * 100;
    const moodTags: MoodTag[] = [];
    if (computedYield >= 4.6) moodTags.push('High Yield');
    if (price <= 6500000) moodTags.push('Starter Budget');
    if (trend5YrCagr >= 8.5) moodTags.push('Fast Growth');
    if (
      item.locality === 'C-Scheme' ||
      item.locality === 'Malviya Nagar' ||
      item.locality === 'Bani Park' ||
      item.propertyType === 'Penthouse' ||
      price >= 22000000
    ) {
      moodTags.push('Luxury Heritage');
    }
    if (
      item.bhk >= 2 &&
      (item.locality === 'Vaishali Nagar' ||
        item.locality === 'Mansarovar' ||
        item.locality === 'Sodala' ||
        item.propertyType === 'Villa')
    ) {
      moodTags.push('Family Calm');
    }
    if (moodTags.length === 0) moodTags.push('Family Calm');

    const bhkDescriptor =
      item.propertyType === 'Plot' ? `${item.bhk} BHK-ready` : `${item.bhk} BHK`;

    const summary = `${bhkDescriptor} ${item.propertyType.toLowerCase()} in ${microSpot}, ${item.locality}, blending pink-sandstone neighbourhood warmth with ${computedYield.toFixed(2)}% illustrative gross rental yield.`;

    const pros = [
      profile.proNote,
      `Balanced ${trend5YrCagr}% 5-year historical CAGR across ${item.locality}.`,
      `${item.propertyType} format sized at ${areaSqFt.toLocaleString('en-IN')} sq ft for strong livability.`,
    ];

    const risks = [
      profile.riskNote,
      item.propertyType === 'Plot'
        ? 'Plot cash flow depends on lease/development timing until vertical buildout.'
        : 'Routine society upkeep and brokerage cycle assumptions affect net rental yield.',
    ];

    const record: PropertyRecord = {
      id: `${item.locality.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${idx + 1}`,
      title,
      locality: item.locality,
      microLocation: `${microSpot}, ${item.locality}`,
      propertyType: item.propertyType,
      bhk: item.bhk,
      price,
      areaSqFt,
      monthlyRent,
      trend5YrCagr,
      connectivityScore,
      imageUrl,
      summary,
      moodTags,
      priceHistory,
      amenities: profile.landmarks,
      pros,
      risks,
    };

    return computePropertyMetrics(record);
  });
}

export const PROPERTIES: PropertyMetrics[] = generateSeededJaipurDataset();

export function getLocalitySnapshots(items: PropertyMetrics[] = PROPERTIES): LocalitySnapshot[] {
  return JAIPUR_LOCALITIES.map((locality) => {
    const matches = items.filter((p) => p.locality === locality);
    const count = matches.length || 1;
    const avgYield = Number(
      (matches.reduce((sum, p) => sum + p.rentalYield, 0) / count).toFixed(2)
    );
    const avgPricePerSqFt = Math.round(
      matches.reduce((sum, p) => sum + p.pricePerSqFt, 0) / count
    );
    const avgMonthlyRent = Math.round(
      matches.reduce((sum, p) => sum + p.monthlyRent, 0) / count
    );
    const avgCagr = Number(
      (matches.reduce((sum, p) => sum + p.trend5YrCagr, 0) / count).toFixed(1)
    );
    const avgScore = Math.round(
      matches.reduce((sum, p) => sum + p.investmentScore, 0) / count
    );

    return {
      locality,
      propertyCount: matches.length,
      avgYield,
      avgPricePerSqFt,
      avgMonthlyRent,
      avgCagr,
      avgScore,
    };
  });
}

export function formatINRCompact(value: number): string {
  if (value >= 10000000) {
    return `₹${(value / 10000000).toFixed(2)} Cr`;
  }
  return `₹${(value / 100000).toFixed(1)} L`;
}

export function formatINRExact(value: number): string {
  return `₹${value.toLocaleString('en-IN')}`;
}
