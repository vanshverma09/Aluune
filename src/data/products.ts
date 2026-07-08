// Product Type Definition
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  size: string;
  category: string;
  description: string;
  shortDescription?: string;
  image: string;  // Main image URL from Firebase Storage
  images?: string[];  // Array of all image URLs from Firebase Storage
  rating: number;
  reviewCount: number;
  tags?: string[];
  isBestSeller?: boolean;
  isNew?: boolean;
  spf?: string;
  comingSoon?: boolean;
  bulkOrderOnly?: boolean;
}

// Sample Products with Firebase Storage URLs
export const products: Product[] = [
  {
    id: 'velvet-sun-shield-spf-50',
    name: 'Velvet Sun Shield SPF 50',
    price: 599,
    originalPrice: 799,
    size: '50ml',
    category: 'Sunscreen',
    description: 'Advanced mineral-based sunscreen with lightweight texture and natural matte finish. Protects against UVA and UVB rays while nourishing the skin.',
    shortDescription: 'Advanced mineral-based sunscreen with lightweight texture...',
    image: 'https://firebasestorage.googleapis.com/v0/b/aluune-web.appspot.com/o/products%2Fsunscreen-main.jpg?alt=media',
    images: [
      'https://firebasestorage.googleapis.com/v0/b/aluune-web.appspot.com/o/products%2Fsunscreen-main.jpg?alt=media',
      'https://firebasestorage.googleapis.com/v0/b/aluune-web.appspot.com/o/products%2Fsunscreen-1.jpg?alt=media',
      'https://firebasestorage.googleapis.com/v0/b/aluune-web.appspot.com/o/products%2Fsunscreen-2.jpg?alt=media',
      'https://firebasestorage.googleapis.com/v0/b/aluune-web.appspot.com/o/products%2Fsunscreen-3.jpg?alt=media',
    ],
    rating: 4.8,
    reviewCount: 324,
    tags: ['sunscreen', 'spf', 'mineral', 'uv-protection'],
    isBestSeller: true,
    isNew: false,
    spf: 'SPF 50',
  },
  {
    id: 'aluune-ritual-strips',
    name: 'Aluune Ritual Strips',
    price: 70,
    originalPrice: 100,
    size: '15 pcs pack',
    category: 'Bulk Order',
    description: 'Aluune Ritual Strips is a bulk-order skincare format made for modern routines and easy WhatsApp ordering. The 15-piece pack is lightweight, travel-friendly, and designed for convenient everyday use.',
    shortDescription: 'Bulk-order skincare strips in a 15-piece pack.',
    image: 'https://firebasestorage.googleapis.com/v0/b/aluune-web.appspot.com/o/products%2Fpre.png?alt=media',
    images: ['https://firebasestorage.googleapis.com/v0/b/aluune-web.appspot.com/o/products%2Fpre.png?alt=media'],
    rating: 4.9,
    reviewCount: 18,
    tags: ['bulk order', 'whatsapp order', 'ritual essentials', 'travel-friendly'],
    isBestSeller: true,
    isNew: true,
    bulkOrderOnly: true,
  },
  {
    id: 'heritage-hydrating-moisturizer',
    name: 'Heritage Hydrating Moisturizer',
    price: 499,
    originalPrice: 699,
    size: '50ml',
    category: 'Moisturizer',
    description: 'Rich hydrating moisturizer infused with natural ingredients. Deeply moisturizes and nourishes dry to normal skin while maintaining skin barrier.',
    shortDescription: 'Rich hydrating moisturizer infused with natural ingredients...',
    image: 'https://firebasestorage.googleapis.com/v0/b/aluune-web.appspot.com/o/products%2Fmoisturizer-main.jpg?alt=media',
    images: [
      'https://firebasestorage.googleapis.com/v0/b/aluune-web.appspot.com/o/products%2Fmoisturizer-main.jpg?alt=media',
      'https://firebasestorage.googleapis.com/v0/b/aluune-web.appspot.com/o/products%2Fmoisturizer-1.jpg?alt=media',
      'https://firebasestorage.googleapis.com/v0/b/aluune-web.appspot.com/o/products%2Fmoisturizer-2.jpg?alt=media',
      'https://firebasestorage.googleapis.com/v0/b/aluune-web.appspot.com/o/products%2Fmoisturizer-3.jpg?alt=media',
    ],
    rating: 4.9,
    reviewCount: 512,
    tags: ['moisturizer', 'hydrating', 'natural'],
    isBestSeller: true,
    isNew: false,
  },
  {
    id: 'radiance-boosting-serum',
    name: 'Radiance Boosting Serum',
    price: 699,
    originalPrice: 999,
    size: '30ml',
    category: 'Serum',
    description: 'Lightweight serum enriched with vitamin C and botanical extracts. Brightens complexion, boosts radiance, and improves skin texture.',
    shortDescription: 'Lightweight serum enriched with vitamin C and botanical extracts...',
    image: 'https://firebasestorage.googleapis.com/v0/b/aluune-web.appspot.com/o/products%2Fserum-main.jpg?alt=media',
    images: [
      'https://firebasestorage.googleapis.com/v0/b/aluune-web.appspot.com/o/products%2Fserum-main.jpg?alt=media',
      'https://firebasestorage.googleapis.com/v0/b/aluune-web.appspot.com/o/products%2Fserum-1.jpg?alt=media',
      'https://firebasestorage.googleapis.com/v0/b/aluune-web.appspot.com/o/products%2Fserum-2.jpg?alt=media',
      'https://firebasestorage.googleapis.com/v0/b/aluune-web.appspot.com/o/products%2Fserum-3.jpg?alt=media',
    ],
    rating: 4.7,
    reviewCount: 198,
    tags: ['serum', 'brightening', 'vitamin-c'],
    isBestSeller: false,
    isNew: true,
  },
];
