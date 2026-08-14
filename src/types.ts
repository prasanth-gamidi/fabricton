export interface LabSpecs {
  material: string;
  weightGsm: number;
  weightLabel: string;
  breathabilityIndex: 'Low' | 'Medium' | 'High' | 'Ultra-High';
  breathabilityScore: number; // 0-100
  softnessScore: number; // 0-100
  tensileStretchScore: number; // 0-100
  origin: string;
  weaveType: string;
  care: string;
}

export interface ProductColor {
  name: string;
  hex: string;
  image?: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  category: 'Outerwear' | 'Shirting' | 'Knitwear' | 'Suiting' | 'Accessories';
  fabricType: 'Merino Wool' | 'Egyptian Cotton' | 'Cashmere Blend' | 'Technical Silk' | 'Heavyweight Linen';
  fabricCode: string;
  rating: number;
  reviewsCount: number;
  sampleAvailable: boolean;
  featured?: boolean;
  images: {
    primary: string;
    macroWeave: string;
    craftDetail: string;
    styled?: string;
  };
  colors: ProductColor[];
  sizes: ('XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL')[];
  labSpecs: LabSpecs;
  relatedProductIds?: string[];
}

export interface FabricSwatch {
  id: string;
  code: string;
  name: string;
  gsm: number;
  momme?: number;
  description: string;
  composition: string;
  softnessScore: number;
  breathabilityScore: number;
  tensileScore: number;
  image: string;
  price: number;
  origin: string;
  bestFor: string;
  tags: string[];
}

export interface CartItem {
  id: string;
  type: 'product' | 'swatch';
  itemId: string;
  title: string;
  subtitle: string;
  price: number;
  quantity: number;
  color?: string;
  size?: string;
  image: string;
  code?: string;
}

export interface SampleTrackingItem {
  id: string;
  swatchCode: string;
  swatchName: string;
  image: string;
  color: string;
  gsm: number;
  composition: string;
  status: 'requested' | 'preparing' | 'shipped' | 'delivered';
  orderDate: string;
  deliveredDate?: string;
  estimatedArrival?: string;
  trackingNumber: string;
  userNotes?: string;
  rating?: number;
  tags: string[];
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  company: string;
  address: string;
  apartment: string;
  country: string;
  city: string;
  postalCode: string;
  phone: string;
  saveInfo: boolean;
}

export type ViewScreen = 
  | 'home'
  | 'fabric-lab'
  | 'marketplace'
  | 'product-detail'
  | 'checkout'
  | 'sample-tracking'
  | 'our-story';
