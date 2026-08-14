import { Product, FabricSwatch, SampleTrackingItem } from '../types';

export const FABRIC_SWATCHES: FabricSwatch[] = [
  {
    id: 'swatch-1',
    code: 'EC-120',
    name: 'Egyptian Cotton',
    gsm: 120,
    description: 'Long-staple fibers ensuring unparalleled softness and longevity. Ideal for crisp shirting and lightweight tailoring.',
    composition: '100% Giza 87 Egyptian Cotton',
    softnessScore: 90,
    breathabilityScore: 88,
    tensileScore: 35,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
    price: 5,
    origin: 'Biella, Italy (Fibers from Nile Delta)',
    bestFor: 'Structured button-downs, crisp collars, formal shirting',
    tags: ['Long-Staple', 'Machine Washable', 'High Breathability']
  },
  {
    id: 'swatch-2',
    code: 'LB-240',
    name: 'Heavyweight Linen Blend',
    gsm: 240,
    description: 'A structured composite offering the breathability of linen with enhanced drape and reduced creasing. Perfect for unstructured suiting.',
    composition: '65% Belgian Flax Linen, 35% Organic Cotton',
    softnessScore: 60,
    breathabilityScore: 95,
    tensileScore: 20,
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80',
    price: 5,
    origin: 'Flanders, Belgium',
    bestFor: 'Relaxed blazers, summer trousers, architectural tunics',
    tags: ['Natural Texture', 'Anti-Static', 'High Airflow']
  },
  {
    id: 'swatch-3',
    code: 'MW-SUPER150',
    name: 'Super 150s Merino',
    gsm: 280,
    description: 'Ultra-fine micron count yielding a liquid drape and excellent thermal regulation. The pinnacle of four-season suiting.',
    composition: '100% Extra-Fine Australian Merino Wool',
    softnessScore: 85,
    breathabilityScore: 82,
    tensileScore: 45,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80',
    price: 6,
    origin: 'Piedmont, Italy',
    bestFor: 'Bespoke suits, tailored overcoats, refined trousers',
    tags: ['15.5 Micron', 'Natural Elasticity', 'Thermo-Regulating']
  },
  {
    id: 'swatch-4',
    code: 'SLK-102-GLD',
    name: 'Aurelia Silk Charmeuse',
    gsm: 85,
    momme: 19,
    description: 'Lustrous satin weave with natural temperature regulating properties. Exceptionally smooth against sensitive skin.',
    composition: '100% Grade 6A Mulberry Silk',
    softnessScore: 98,
    breathabilityScore: 78,
    tensileScore: 30,
    image: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=800&q=80',
    price: 7,
    origin: 'Hangzhou, China',
    bestFor: 'Fluid blouses, slip dresses, luxury interior linings',
    tags: ['Hypoallergenic', '19 Momme', 'Liquid Drape']
  },
  {
    id: 'swatch-5',
    code: 'TX-8492-CW',
    name: 'Highland Heritage Tweed',
    gsm: 450,
    description: 'Dense twill weave spun from Scottish mountain wool. Robust barrier against weather with rich depth of tone.',
    composition: '100% Cheviot Pure New Wool',
    softnessScore: 52,
    breathabilityScore: 65,
    tensileScore: 70,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
    price: 6,
    origin: 'Outer Hebrides, Scotland',
    bestFor: 'Heavy winter overcoats, structured trenches, cape coats',
    tags: ['Weather-Resistant', 'Heritage Twill', 'Zero Synthetics']
  },
  {
    id: 'swatch-6',
    code: 'CSH-320',
    name: 'Grade-A Mongolian Cashmere',
    gsm: 320,
    description: 'Ultra-soft underfleece combed by hand in the Gobi desert. Weightless warmth with pill-resistant finish.',
    composition: '100% Pure Mongolian Cashmere',
    softnessScore: 100,
    breathabilityScore: 84,
    tensileScore: 40,
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    price: 8,
    origin: 'Inner Mongolia',
    bestFor: 'Loop scarves, heavy knit sweaters, cocoon cardigans',
    tags: ['Hand-Combed', 'Cloud-Like Softness', 'Grade 6A']
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-oxford-essential',
    name: 'The Oxford Essential',
    subtitle: '100% Giza 87 Egyptian Cotton',
    description: 'Crafted from 120s two-ply Egyptian cotton, woven in Biella, Italy. A testament to uncompromising structure and breathable comfort.',
    price: 245,
    category: 'Shirting',
    fabricType: 'Egyptian Cotton',
    fabricCode: 'EC-120',
    rating: 4.9,
    reviewsCount: 56,
    sampleAvailable: true,
    featured: true,
    images: {
      primary: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=80',
      macroWeave: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
      craftDetail: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80',
      styled: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1000&q=80'
    },
    colors: [
      { name: 'Pristine White', hex: '#FFFFFF' },
      { name: 'Light Blue', hex: '#BDD2E1' },
      { name: 'Obsidian Charcoal', hex: '#262628' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    labSpecs: {
      material: '100% Giza 87 Egyptian Cotton',
      weightGsm: 115,
      weightLabel: '115 g/m² (Light-Medium)',
      breathabilityIndex: 'High',
      breathabilityScore: 88,
      softnessScore: 90,
      tensileStretchScore: 35,
      origin: 'Biella, Italy',
      weaveType: 'Two-Ply Royal Oxford',
      care: 'Gentle cycle 30°C or Dry Clean. Warm iron while slightly damp.'
    },
    relatedProductIds: ['prod-poplin-tunic', 'prod-standard-collar', 'prod-formal-cuff']
  },
  {
    id: 'prod-architect-overcoat',
    name: 'The Architect Overcoat',
    subtitle: 'Heavyweight Merino Blend',
    description: 'An imposing double-breasted silhouette sculpted from dense double-faced wool. Features horn buttons, deep storm welt pockets, and a clean structured drape.',
    price: 850,
    category: 'Outerwear',
    fabricType: 'Merino Wool',
    fabricCode: 'MW-SUPER150',
    rating: 5.0,
    reviewsCount: 42,
    sampleAvailable: true,
    featured: true,
    images: {
      primary: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1000&q=80',
      macroWeave: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80',
      craftDetail: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80',
      styled: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80'
    },
    colors: [
      { name: 'Obsidian Marled', hex: '#222224' },
      { name: 'Camel Heather', hex: '#A88B69' },
      { name: 'Deep Navy', hex: '#1B2433' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    labSpecs: {
      material: '85% Super 150s Merino, 15% Mongolian Cashmere',
      weightGsm: 480,
      weightLabel: '480 g/m² (Heavyweight Structured)',
      breathabilityIndex: 'Medium',
      breathabilityScore: 72,
      softnessScore: 92,
      tensileStretchScore: 42,
      origin: 'Biella, Italy',
      weaveType: 'Double-Faced Wool Twill',
      care: 'Specialist dry clean only.'
    },
    relatedProductIds: ['prod-structured-wool-blazer', 'prod-cashmere-loop-scarf', 'prod-highland-tweed']
  },
  {
    id: 'prod-optic-silk-blouse',
    name: 'Optic Silk Blouse',
    subtitle: 'Technical Silk Weave',
    description: 'A fluid, minimalist garment featuring a concealed mother-of-pearl placket and back pleat detail. Designed to drape naturally across the shoulders.',
    price: 320,
    category: 'Shirting',
    fabricType: 'Technical Silk',
    fabricCode: 'SLK-102-GLD',
    rating: 4.0,
    reviewsCount: 18,
    sampleAvailable: false,
    images: {
      primary: 'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=1000&q=80',
      macroWeave: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=800&q=80',
      craftDetail: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80'
    },
    colors: [
      { name: 'Optic White', hex: '#FDFEFE' },
      { name: 'Muted Champagne', hex: '#D8C4A9' },
      { name: 'Obsidian Noir', hex: '#18181A' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    labSpecs: {
      material: '100% Grade 6A Mulberry Silk',
      weightGsm: 95,
      weightLabel: '19 Momme (Lightweight Liquid)',
      breathabilityIndex: 'High',
      breathabilityScore: 84,
      softnessScore: 98,
      tensileStretchScore: 28,
      origin: 'Hangzhou, China',
      weaveType: 'Sand-Washed Charmeuse',
      care: 'Hand wash cold or gentle silk dry clean.'
    },
    relatedProductIds: ['prod-oxford-essential', 'prod-minimalist-silk-cami']
  },
  {
    id: 'prod-cashmere-loop-scarf',
    name: 'Cashmere Loop Scarf',
    subtitle: 'Lab Certified Warmth',
    description: 'Generously proportioned seamless loop scarf crafted from hand-combed Mongolian cashmere yarn. Fluffy, featherweight, and deeply insulating.',
    price: 180,
    category: 'Accessories',
    fabricType: 'Cashmere Blend',
    fabricCode: 'CSH-320',
    rating: 4.5,
    reviewsCount: 5,
    sampleAvailable: true,
    images: {
      primary: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=1000&q=80',
      macroWeave: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
      craftDetail: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=800&q=80'
    },
    colors: [
      { name: 'Oatmeal Heather', hex: '#D4C9BC' },
      { name: 'Charcoal Shadow', hex: '#313135' },
      { name: 'Camel Melange', hex: '#B59473' }
    ],
    sizes: ['M'],
    labSpecs: {
      material: '100% Grade-A Mongolian Cashmere',
      weightGsm: 320,
      weightLabel: '320 g/m² (Plush Thermal)',
      breathabilityIndex: 'Ultra-High',
      breathabilityScore: 90,
      softnessScore: 100,
      tensileStretchScore: 40,
      origin: 'Inner Mongolia',
      weaveType: 'Seamless 7-Gauge Ribbed Knit',
      care: 'Hand wash with cashmere shampoo. Dry flat.'
    },
    relatedProductIds: ['prod-architect-overcoat', 'prod-highland-tweed']
  },
  {
    id: 'prod-structured-wool-blazer',
    name: 'The Structured Wool Blazer',
    subtitle: 'Super 150s Merino Wool',
    description: 'A modern architectural blazer with soft canvassing, natural shoulder roping, and horn buttons. Tailored with surgical precision.',
    price: 850,
    category: 'Suiting',
    fabricType: 'Merino Wool',
    fabricCode: 'MW-SUPER150',
    rating: 4.9,
    reviewsCount: 38,
    sampleAvailable: true,
    images: {
      primary: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1000&q=80',
      macroWeave: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80',
      craftDetail: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80'
    },
    colors: [
      { name: 'Charcoal', hex: '#2B2C30' },
      { name: 'Obsidian Black', hex: '#161617' },
      { name: 'Raw Umber', hex: '#584C3F' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    labSpecs: {
      material: '100% Extra-Fine Australian Merino Wool (Super 150s)',
      weightGsm: 280,
      weightLabel: '280 g/m² (Four-Season Tailoring)',
      breathabilityIndex: 'High',
      breathabilityScore: 82,
      softnessScore: 88,
      tensileStretchScore: 45,
      origin: 'Piedmont, Italy',
      weaveType: 'Worsted Serge Twill',
      care: 'Specialist dry clean only.'
    },
    relatedProductIds: ['prod-biella-pleated-trousers', 'prod-oxford-essential']
  },
  {
    id: 'prod-unstructured-linen-blazer',
    name: 'Unstructured Linen Blazer',
    subtitle: 'Heavyweight Belgian Flax Linen',
    description: 'An airy, unlined summer jacket that embraces natural texture. Designed to develop character with wear and soften naturally over decades.',
    price: 620,
    category: 'Suiting',
    fabricType: 'Heavyweight Linen',
    fabricCode: 'LB-240',
    rating: 4.8,
    reviewsCount: 29,
    sampleAvailable: true,
    images: {
      primary: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80',
      macroWeave: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80',
      craftDetail: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80'
    },
    colors: [
      { name: 'Natural Ecru', hex: '#E6DFC8' },
      { name: 'Sage Moss', hex: '#87917C' },
      { name: 'Indigo Ink', hex: '#263447' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    labSpecs: {
      material: '65% Belgian Flax Linen, 35% Organic Cotton',
      weightGsm: 240,
      weightLabel: '240 g/m² (Structured Linen)',
      breathabilityIndex: 'Ultra-High',
      breathabilityScore: 95,
      softnessScore: 65,
      tensileStretchScore: 20,
      origin: 'Flanders, Belgium',
      weaveType: 'Open Canvas Weave',
      care: 'Dry clean or gentle hand wash.'
    },
    relatedProductIds: ['prod-poplin-tunic', 'prod-oxford-essential']
  },
  {
    id: 'prod-highland-tweed',
    name: 'Highland Tweed Trench',
    subtitle: 'Highland Heritage Tweed',
    description: 'Weatherproof heavy Scottish wool crafted into an enduring storm trench with storm flap, throat latch, and deep box pleat back.',
    price: 980,
    category: 'Outerwear',
    fabricType: 'Merino Wool',
    fabricCode: 'TX-8492-CW',
    rating: 5.0,
    reviewsCount: 14,
    sampleAvailable: true,
    images: {
      primary: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1000&q=80',
      macroWeave: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
      craftDetail: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80'
    },
    colors: [
      { name: 'Obsidian Marled', hex: '#2C2A29' },
      { name: 'Forest Lovat', hex: '#3E4739' }
    ],
    sizes: ['S', 'M', 'L'],
    labSpecs: {
      material: '100% Cheviot Pure New Wool',
      weightGsm: 450,
      weightLabel: '450 g/m² (Heavy Storm Armor)',
      breathabilityIndex: 'Medium',
      breathabilityScore: 65,
      softnessScore: 52,
      tensileStretchScore: 70,
      origin: 'Outer Hebrides, Scotland',
      weaveType: 'Herringbone Tweed Twill',
      care: 'Specialist dry clean only.'
    },
    relatedProductIds: ['prod-architect-overcoat', 'prod-cashmere-loop-scarf']
  },
  {
    id: 'prod-minimalist-silk-cami',
    name: 'Minimalist Silk Cami',
    subtitle: 'Aurelia Silk Charmeuse',
    description: 'Bias-cut camisole with delicate French seams and razor-thin adjustable straps. Liquid drape that skims effortlessly.',
    price: 210,
    category: 'Shirting',
    fabricType: 'Technical Silk',
    fabricCode: 'SLK-102-GLD',
    rating: 4.7,
    reviewsCount: 31,
    sampleAvailable: true,
    images: {
      primary: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80',
      macroWeave: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=800&q=80',
      craftDetail: 'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=800&q=80'
    },
    colors: [
      { name: 'Muted Gold', hex: '#D4AF37' },
      { name: 'Obsidian Black', hex: '#1C1C1E' },
      { name: 'Pearl Cream', hex: '#F7F4EB' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    labSpecs: {
      material: '100% Grade 6A Mulberry Silk',
      weightGsm: 85,
      weightLabel: '19 Momme',
      breathabilityIndex: 'High',
      breathabilityScore: 80,
      softnessScore: 98,
      tensileStretchScore: 30,
      origin: 'Hangzhou, China',
      weaveType: 'Bias Satin Charmeuse',
      care: 'Hand wash cold or gentle dry clean.'
    },
    relatedProductIds: ['prod-optic-silk-blouse', 'prod-oxford-essential']
  },
  {
    id: 'prod-biella-pleated-trousers',
    name: 'Biella Pleated Trousers',
    subtitle: 'Super 150s Merino Wool',
    description: 'High-waisted trousers with deep double forward pleats, side adjusters, and a clean taper. The benchmark of modern sartorial balance.',
    price: 440,
    category: 'Suiting',
    fabricType: 'Merino Wool',
    fabricCode: 'MW-SUPER150',
    rating: 4.9,
    reviewsCount: 38,
    sampleAvailable: true,
    images: {
      primary: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=1000&q=80',
      macroWeave: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80',
      craftDetail: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80'
    },
    colors: [
      { name: 'Charcoal Grey', hex: '#343538' },
      { name: 'Midnight Blue', hex: '#1C2533' },
      { name: 'Flannel Brown', hex: '#524338' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    labSpecs: {
      material: '100% Super 150s Merino Wool',
      weightGsm: 280,
      weightLabel: '280 g/m²',
      breathabilityIndex: 'High',
      breathabilityScore: 85,
      softnessScore: 90,
      tensileStretchScore: 40,
      origin: 'Piedmont, Italy',
      weaveType: 'Worsted Gabardine',
      care: 'Specialist dry clean.'
    },
    relatedProductIds: ['prod-structured-wool-blazer', 'prod-oxford-essential']
  },
  // Related items from product detail screen
  {
    id: 'prod-poplin-tunic',
    name: 'The Poplin Tunic',
    subtitle: '100% Giza 87 Egyptian Cotton',
    description: 'An elongated poplin tunic with a banded mandarin collar and side slits.',
    price: 210,
    category: 'Shirting',
    fabricType: 'Egyptian Cotton',
    fabricCode: 'EC-120',
    rating: 4.8,
    reviewsCount: 22,
    sampleAvailable: true,
    images: {
      primary: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1000&q=80',
      macroWeave: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
      craftDetail: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80'
    },
    colors: [{ name: 'Pristine White', hex: '#FFFFFF' }],
    sizes: ['S', 'M', 'L'],
    labSpecs: {
      material: '100% Giza 87 Egyptian Cotton',
      weightGsm: 110,
      weightLabel: '110 g/m²',
      breathabilityIndex: 'High',
      breathabilityScore: 90,
      softnessScore: 92,
      tensileStretchScore: 30,
      origin: 'Biella, Italy',
      weaveType: 'Crisp Poplin',
      care: 'Machine wash warm.'
    }
  },
  {
    id: 'prod-standard-collar',
    name: 'The Standard Collar - Light Blue',
    subtitle: '100% Giza 87 Egyptian Cotton',
    description: 'Timeless semi-spread collar shirting in an airy two-ply basketweave weave.',
    price: 245,
    category: 'Shirting',
    fabricType: 'Egyptian Cotton',
    fabricCode: 'EC-120',
    rating: 4.9,
    reviewsCount: 31,
    sampleAvailable: true,
    images: {
      primary: 'https://images.unsplash.com/photo-1620012253295-c15c429fbb41?auto=format&fit=crop&w=1000&q=80',
      macroWeave: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
      craftDetail: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80'
    },
    colors: [{ name: 'Light Blue', hex: '#BDD2E1' }],
    sizes: ['S', 'M', 'L', 'XL'],
    labSpecs: {
      material: '100% Giza 87 Egyptian Cotton',
      weightGsm: 115,
      weightLabel: '115 g/m²',
      breathabilityIndex: 'High',
      breathabilityScore: 88,
      softnessScore: 90,
      tensileStretchScore: 35,
      origin: 'Biella, Italy',
      weaveType: 'Royal Oxford',
      care: 'Warm wash, iron damp.'
    }
  },
  {
    id: 'prod-formal-cuff',
    name: 'The Formal French Cuff',
    subtitle: '100% Giza 87 Egyptian Cotton',
    description: 'A formal evening shirt with double French cuffs and removable stud placket.',
    price: 295,
    category: 'Shirting',
    fabricType: 'Egyptian Cotton',
    fabricCode: 'EC-120',
    rating: 5.0,
    reviewsCount: 19,
    sampleAvailable: true,
    images: {
      primary: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1000&q=80',
      macroWeave: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
      craftDetail: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80'
    },
    colors: [{ name: 'Pristine White', hex: '#FFFFFF' }],
    sizes: ['S', 'M', 'L', 'XL'],
    labSpecs: {
      material: '100% Giza 87 Egyptian Cotton',
      weightGsm: 125,
      weightLabel: '125 g/m²',
      breathabilityIndex: 'High',
      breathabilityScore: 86,
      softnessScore: 94,
      tensileStretchScore: 30,
      origin: 'Biella, Italy',
      weaveType: 'Two-Fold Marcella Weave',
      care: 'Specialist shirt press or dry clean.'
    }
  }
];

export const INITIAL_SAMPLE_TRACKING: SampleTrackingItem[] = [
  {
    id: 'track-1',
    swatchCode: 'TX-8492-CW',
    swatchName: 'Highland Heritage Tweed',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
    color: 'Obsidian Marled',
    gsm: 450,
    composition: '100% Wool',
    status: 'shipped',
    orderDate: 'Oct 20, 2024',
    estimatedArrival: 'Oct 24',
    trackingNumber: 'ETH-849281-US',
    tags: ['450 GSM', '100% Wool', 'Obsidian Marled']
  },
  {
    id: 'track-2',
    swatchCode: 'SLK-102-GLD',
    swatchName: 'Aurelia Silk Charmeuse',
    image: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=800&q=80',
    color: 'Muted Gold',
    gsm: 85,
    composition: '100% Silk',
    status: 'delivered',
    orderDate: 'Oct 08, 2024',
    deliveredDate: 'Oct 12',
    trackingNumber: 'ETH-662910-US',
    userNotes: 'Sublime liquid drape, very slight amber undertone that catches candlelight beautifully.',
    rating: 5,
    tags: ['Muted Gold', '19 Momme', '100% Silk']
  },
  {
    id: 'track-3',
    swatchCode: 'CTN-441-WHT',
    swatchName: 'Optic Poplin',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
    color: 'Optic White',
    gsm: 120,
    composition: '100% Cotton',
    status: 'delivered',
    orderDate: 'Sep 24, 2024',
    deliveredDate: 'Sep 28',
    trackingNumber: 'ETH-441209-US',
    userNotes: 'Crisp hand feel, perfect structure for the Oxford Essential shirt.',
    rating: 5,
    tags: ['Optic White', '120 GSM', '100% Cotton']
  }
];
