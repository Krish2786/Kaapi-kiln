export interface Product {
  id: string;
  name: string;
  subtitle: string;
  roastLevel: 'Light' | 'Light-Medium' | 'Medium' | 'Medium-Dark' | 'Dark';
  flavorNotes: string[];
  bestFor: string[];
  price: {
    '250g': number;
    '500g': number;
    '1kg': number;
  };
  grindOptions: string[];
  radarScores: {
    body: number;
    acidity: number;
    sweetness: number;
    roastIntensity: number;
  };
  imageSrc: string;
  batchNumber: string;
  altitude: string;
  estateRegion: string;
  filterCategories: string[];
}

const DEFAULT_GRIND_OPTIONS: string[] = [
  'Whole Bean',
  'South Indian Filter',
  'French Press',
  'Espresso',
];

function roundToNearestTen(value: number): number {
  return Math.round(value / 10) * 10;
}

function buildPriceTiers(base250g: number): Product['price'] {
  return {
    '250g': base250g,
    '500g': roundToNearestTen(base250g * 1.9),
    '1kg': roundToNearestTen(base250g * 3.6),
  };
}

export const products: Product[] = [
  {
    id: 'malnad-heritage-blend',
    name: 'Malnad Heritage Blend',
    subtitle: '80:20 Filter Roast',
    roastLevel: 'Medium-Dark',
    flavorNotes: ['Dark Chocolate', 'Roasted Hazelnut', 'Jaggery'],
    bestFor: ['South Indian Filter', 'Moka Pot', 'Milk-Based Espresso'],
    price: buildPriceTiers(440),
    grindOptions: [...DEFAULT_GRIND_OPTIONS],
    radarScores: {
      body: 4,
      acidity: 2,
      sweetness: 3,
      roastIntensity: 4,
    },
    imageSrc: '/images/aerial-coffee-cup.png',
    batchNumber: 'KK-2024-0847',
    altitude: '1,100–1,350m',
    estateRegion: 'Chikmagalur, Karnataka',
    filterCategories: ['Chocolate', 'Nutty', 'Filter Blends'],
  },
  {
    id: 'bababudangiri-peaberry-reserve',
    name: 'Bababudangiri Peaberry Reserve',
    subtitle: '100% Single-Estate Arabica',
    roastLevel: 'Medium',
    flavorNotes: ['Caramel', 'Toasted Almond', 'Sweet Orange'],
    bestFor: ['Pour Over', 'AeroPress', 'South Indian Filter'],
    price: buildPriceTiers(520),
    grindOptions: [...DEFAULT_GRIND_OPTIONS],
    radarScores: {
      body: 3,
      acidity: 3,
      sweetness: 4,
      roastIntensity: 3,
    },
    imageSrc: '/images/coffee-beans-closeup.png',
    batchNumber: 'KK-2024-0852',
    altitude: '1,400–1,650m',
    estateRegion: 'Bababudangiri Hills, Chikmagalur',
    filterCategories: ['Nutty', 'Citrus'],
  },
  {
    id: 'shevaroy-monsoon-malabar',
    name: 'Shevaroy Monsoon Malabar',
    subtitle: 'Monsooned Single-Origin',
    roastLevel: 'Dark',
    flavorNotes: ["Baker's Cocoa", 'Clove', 'Low-Acid Earthy Body'],
    bestFor: ['Espresso', 'French Press', 'South Indian Filter'],
    price: buildPriceTiers(490),
    grindOptions: [...DEFAULT_GRIND_OPTIONS],
    radarScores: {
      body: 5,
      acidity: 1,
      sweetness: 2,
      roastIntensity: 5,
    },
    imageSrc: '/images/estate-farmland-aerial.png',
    batchNumber: 'KK-2024-0861',
    altitude: '1,200–1,450m',
    estateRegion: 'Yercaud, Shevaroy Hills, Tamil Nadu',
    filterCategories: ['Chocolate', 'Spiced'],
  },
  {
    id: 'nilgiri-high-grown-honey-process',
    name: 'Nilgiri High-Grown Honey Process',
    subtitle: 'Yellow Honey Single-Estate',
    roastLevel: 'Light-Medium',
    flavorNotes: ['Mandarin Citrus', 'Raw Honey', 'Jasmine'],
    bestFor: ['Pour Over', 'Chemex', 'AeroPress'],
    price: buildPriceTiers(550),
    grindOptions: [...DEFAULT_GRIND_OPTIONS],
    radarScores: {
      body: 2,
      acidity: 4,
      sweetness: 4,
      roastIntensity: 2,
    },
    imageSrc: '/images/hand-picking-beans.png',
    batchNumber: 'KK-2024-0869',
    altitude: '1,600–1,850m',
    estateRegion: 'Kotagiri, Nilgiris, Tamil Nadu',
    filterCategories: ['Citrus'],
  },
];

export default products;