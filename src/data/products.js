/*
  All images are sourced from Unsplash — professional women's fashion / abaya / modest dress photography.
  Each product has two images for the hover-swap effect, matched to the product title.
*/

const IMG = {
  // Chinar Abaya — woman in long black elegant dress, editorial
  abaya_black_1: '/assets/images/Abaya1.png',
  abaya_black_2: '/assets/images/Abaya2.png',

  // Massai Maxi Dress — woman in long flowing maxi dress outdoors
  dress_maxi_1: '/assets/images/Abaya3.png',
  dress_maxi_2: '/assets/images/Abaya4.png',

  // Sakura Open Abaya — woman in open-front long kimono/duster
  abaya_open_1: '/assets/images/Abaya5.png',
  abaya_open_2: '/assets/images/Abaya6.png',

  // Occasion Maxi Dress — woman in elegant formal evening gown
  dress_occ_1: '/assets/images/Abaya7.png',
  dress_occ_2: '/assets/images/Abaya8.png',

  // Linen Open Abaya — woman in neutral cream/beige long dress
  abaya_linen_1: '/assets/images/Abaya1.png',
  abaya_linen_2: '/assets/images/Abaya2.png',

  // Georgette Occasion Dress — woman in flowing chiffon formal dress
  dress_flowy_1: '/assets/images/Abaya3.png',
  dress_flowy_2: '/assets/images/Abaya4.png',

  // Embroidered Nida Abaya — woman in embroidered long dark dress
  abaya_emb_1: '/assets/images/Abaya4.png',
  abaya_emb_2: '/assets/images/Abaya6.png',

  // Wrap Maxi Dress — woman in wrap-style long dress, fashion shoot
  dress_wrap_1: '/assets/images/Abaya7.png',
  dress_wrap_2: '/assets/images/Abaya8.png',
};

export const products = [
  {
    id: 1,
    name: 'Chinar Abaya',
    category: 'abayas',
    price: 84.50,
    originalPrice: 169.00,
    badge: 'Sale',
    images: [IMG.abaya_black_1, IMG.abaya_black_2],
    colors: ['Black', 'Navy', 'Taupe'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    isNew: false,
    isBestSeller: true,
    slug: 'chinar-abaya',
  },
  {
    id: 2,
    name: 'Massai Maxi Dress',
    category: 'maxis',
    price: 44.50,
    originalPrice: 89.00,
    badge: 'Sale',
    images: [IMG.dress_maxi_1, IMG.dress_maxi_2],
    colors: ['Black/Brown', 'Navy'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isNew: false,
    isBestSeller: true,
    slug: 'massai-maxi-dress',
  },
  {
    id: 3,
    name: 'Sakura Open Abaya',
    category: 'abayas',
    price: 74.50,
    originalPrice: 149.00,
    badge: 'Sale',
    images: [IMG.abaya_emb_1, IMG.abaya_emb_2],
    colors: ['Blush', 'White', 'Sage'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    isNew: false,
    isBestSeller: true,
    slug: 'sakura-open-abaya',
  },
  {
    id: 4,
    name: 'Occasion Maxi Dress',
    category: 'occasion',
    price: 27.50,
    originalPrice: 55.00,
    badge: 'Sale',
    images: [IMG.dress_occ_1, IMG.dress_occ_2],
    colors: ['Emerald', 'Plum', 'Midnight'],
    sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL'],
    isNew: false,
    isBestSeller: false,
    slug: 'occasion-maxi-dress',
  },
  {
    id: 5,
    name: 'Linen Open Abaya',
    category: 'abayas',
    price: 119.00,
    originalPrice: null,
    badge: 'New In',
    images: [IMG.abaya_linen_1, IMG.abaya_linen_2],
    colors: ['Sand', 'Stone', 'Blush'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isNew: true,
    isBestSeller: false,
    slug: 'linen-open-abaya',
  },
  {
    id: 6,
    name: 'Georgette Occasion Dress',
    category: 'occasion',
    price: 89.00,
    originalPrice: null,
    badge: 'New In',
    images: [IMG.dress_flowy_1, IMG.dress_flowy_2],
    colors: ['Sage', 'Camel', 'Rose'],
    sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL'],
    isNew: true,
    isBestSeller: false,
    slug: 'georgette-occasion-dress',
  },
  {
    id: 7,
    name: 'Embroidered Nida Abaya',
    category: 'abayas',
    price: 139.00,
    originalPrice: null,
    badge: 'New In',
    images: [IMG.abaya_open_1, IMG.abaya_open_2],
    colors: ['Black', 'Midnight Blue'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    isNew: true,
    isBestSeller: true,
    slug: 'embroidered-nida-abaya',
  },
  {
    id: 8,
    name: 'Wrap Maxi Dress',
    category: 'maxis',
    price: 65.00,
    originalPrice: null,
    badge: 'New In',
    images: [IMG.dress_wrap_1, IMG.dress_wrap_2],
    colors: ['Rust', 'Forest', 'Navy'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isNew: true,
    isBestSeller: false,
    slug: 'wrap-maxi-dress',
  },
  {
    id: 9,
    name: 'Classic Closed Abaya',
    category: 'abayas',
    price: 95.00,
    originalPrice: 159.00,
    badge: 'Sale',
    images: [IMG.abaya_emb_1, IMG.abaya_black_2],
    colors: ['Black', 'Charcoal'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    isNew: false,
    isBestSeller: true,
    slug: 'classic-closed-abaya',
  },
  {
    id: 10,
    name: 'Floral Print Maxi',
    category: 'maxis',
    price: 55.00,
    originalPrice: 89.00,
    badge: 'Sale',
    images: [IMG.dress_occ_2, IMG.dress_flowy_1],
    colors: ['Pink/White', 'Blue/White'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isNew: true,
    isBestSeller: true,
    slug: 'floral-print-maxi',
  },
  {
    id: 11,
    name: 'Pearl Embellished Abaya',
    category: 'abayas',
    price: 175.00,
    originalPrice: null,
    badge: null,
    images: [IMG.abaya_linen_2, IMG.abaya_open_2],
    colors: ['Ivory', 'Champagne'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isNew: true,
    isBestSeller: true,
    slug: 'pearl-embellished-abaya',
  },
  {
    id: 12,
    name: 'Crepe Formal Maxi',
    category: 'occasion',
    price: 79.00,
    originalPrice: null,
    badge: null,
    images: [IMG.dress_wrap_2, IMG.dress_occ_1],
    colors: ['Navy', 'Plum', 'Forest'],
    sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL'],
    isNew: true,
    isBestSeller: false,
    slug: 'crepe-formal-maxi',
  },
];

export const categories = [
  { id: 1, name: 'Abayas', slug: 'abayas' },
  { id: 2, name: 'Maxi Dresses', slug: 'maxis' },
  { id: 3, name: 'Occasion Dresses', slug: 'occasion' },
];

export const getSaleProducts = () => products.filter(p => p.badge === 'Sale');
export const getNewProducts = () => products.filter(p => p.isNew);
export const getBestSellers = () => products.filter(p => p.isBestSeller);
export const getProductBySlug = slug => products.find(p => p.slug === slug);
export const getProductsByCategory = cat => products.filter(p => p.category === cat);
