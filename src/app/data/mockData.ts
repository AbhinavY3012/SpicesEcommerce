export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  weight: string;
  tags: string[];
  discount?: number;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
}

export interface Order {
  id: string;
  date: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  items: { product: Product; quantity: number }[];
  total: number;
  trackingNumber?: string;
}

export const categories = [
  { id: 'masala', name: 'Masala Blends', image: '/images/products/garam_masala.png' },
  { id: 'whole', name: 'Whole Spices', image: '/images/products/whole_spices.png' },
  { id: 'organic', name: 'Organic', image: '/images/products/turmeric.png' },
  { id: 'premium', name: 'Premium', image: '/images/products/saffron.png' },
  { id: 'herbs', name: 'Herbs', image: '/images/products/herbs.png' },
  { id: 'seeds', name: 'Seeds', image: 'https://images.unsplash.com/photo-1587049352847-ec4e1a7b72db?w=500&q=80' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Garam Masala Premium',
    category: 'masala',
    price: 299,
    originalPrice: 399,
    image: '/images/products/garam_masala.png',
    description: 'Authentic blend of roasted spices including cardamom, cinnamon, cloves, and black pepper. Perfect for curries and biryanis.',
    rating: 4.8,
    reviewCount: 234,
    inStock: true,
    weight: '100g',
    tags: ['bestseller', 'premium', 'aromatic'],
    discount: 25,
  },
  {
    id: '2',
    name: 'Kashmiri Red Chilli Powder',
    category: 'masala',
    price: 249,
    image: '/images/products/red_chilli.png',
    description: 'Vibrant red color with mild heat. Adds beautiful color to your dishes without overpowering spiciness.',
    rating: 4.6,
    reviewCount: 189,
    inStock: true,
    weight: '200g',
    tags: ['mild heat', 'colorful'],
  },
  {
    id: '3',
    name: 'Organic Turmeric Powder',
    category: 'organic',
    price: 199,
    originalPrice: 250,
    image: '/images/products/turmeric.png',
    description: 'Premium organic turmeric with high curcumin content. Known for anti-inflammatory properties and golden color.',
    rating: 4.9,
    reviewCount: 567,
    inStock: true,
    weight: '150g',
    tags: ['organic', 'bestseller', 'health'],
    discount: 20,
  },
  {
    id: '4',
    name: 'Black Peppercorns Whole',
    category: 'whole',
    price: 179,
    image: '/images/products/whole_spices.png',
    description: 'Freshly sourced black peppercorns from Kerala. Bold, pungent flavor perfect for grinding fresh.',
    rating: 4.7,
    reviewCount: 145,
    inStock: true,
    weight: '100g',
    tags: ['premium', 'aromatic'],
  },
  {
    id: '5',
    name: 'Cinnamon Sticks Ceylon',
    category: 'whole',
    price: 329,
    originalPrice: 400,
    image: '/images/products/whole_spices.png',
    description: 'True Ceylon cinnamon sticks with sweet, delicate flavor. Perfect for desserts and chai.',
    rating: 4.8,
    reviewCount: 203,
    inStock: true,
    weight: '50g',
    tags: ['premium', 'sweet', 'aromatic'],
    discount: 18,
  },
  {
    id: '6',
    name: 'Cumin Seeds',
    category: 'whole',
    price: 149,
    image: '/images/products/whole_spices.png',
    description: 'High-quality cumin seeds with earthy, warming flavor. Essential for tempering and spice blends.',
    rating: 4.5,
    reviewCount: 178,
    inStock: true,
    weight: '200g',
    tags: ['essential', 'everyday'],
  },
  {
    id: '7',
    name: 'Saffron Premium Threads',
    category: 'premium',
    price: 1299,
    originalPrice: 1500,
    image: '/images/products/saffron.png',
    description: 'Pure Kashmiri saffron threads. The world\'s most precious spice, perfect for biryanis and desserts.',
    rating: 5.0,
    reviewCount: 89,
    inStock: true,
    weight: '1g',
    tags: ['luxury', 'premium', 'bestseller'],
    discount: 13,
  },
  {
    id: '8',
    name: 'Cardamom Green Pods',
    category: 'whole',
    price: 399,
    image: '/images/products/whole_spices.png',
    description: 'Fresh green cardamom pods from the Western Ghats. Aromatic and flavorful for tea and desserts.',
    rating: 4.7,
    reviewCount: 234,
    inStock: true,
    weight: '50g',
    tags: ['aromatic', 'premium'],
  },
  {
    id: '9',
    name: 'Coriander Powder',
    category: 'masala',
    price: 129,
    image: 'https://images.unsplash.com/photo-1615967073280-5aaffca30d1d?auto=format&fit=crop&w=800&q=80',
    description: 'Freshly ground coriander powder with citrusy notes. Essential base for curry powders.',
    rating: 4.4,
    reviewCount: 156,
    inStock: true,
    weight: '200g',
    tags: ['essential', 'everyday'],
  },
  {
    id: '10',
    name: 'Mustard Seeds Yellow',
    category: 'seeds',
    price: 99,
    image: 'https://images.unsplash.com/photo-1585095039014-a957a15dedae?auto=format&fit=crop&w=800&q=80',
    description: 'Premium yellow mustard seeds for tempering and pickling. Adds pungent, sharp flavor.',
    rating: 4.3,
    reviewCount: 98,
    inStock: true,
    weight: '100g',
    tags: ['tempering', 'everyday'],
  },
  {
    id: '11',
    name: 'Biryani Masala Special',
    category: 'masala',
    price: 279,
    originalPrice: 350,
    image: '/images/products/garam_masala.png',
    description: 'Special blend for perfect biryani every time. Includes saffron, mace, and cardamom.',
    rating: 4.9,
    reviewCount: 412,
    inStock: true,
    weight: '100g',
    tags: ['bestseller', 'special blend'],
    discount: 20,
  },
  {
    id: '12',
    name: 'Organic Dried Basil',
    category: 'herbs',
    price: 189,
    image: '/images/products/herbs.png',
    description: 'Premium dried basil leaves. Perfect for Italian dishes, pizzas, and pasta.',
    rating: 4.6,
    reviewCount: 87,
    inStock: true,
    weight: '25g',
    tags: ['organic', 'italian'],
  },
];

export const reviews: Review[] = [
  {
    id: 'r1',
    productId: '1',
    userName: 'Priya Sharma',
    rating: 5,
    comment: 'Best garam masala I\'ve ever used! The aroma is incredible and it really elevates my dishes.',
    date: '2026-03-15',
    helpful: 23,
  },
  {
    id: 'r2',
    productId: '1',
    userName: 'Rajesh Kumar',
    rating: 4,
    comment: 'Great quality, though a bit pricey. But worth it for special occasions.',
    date: '2026-03-10',
    helpful: 12,
  },
  {
    id: 'r3',
    productId: '3',
    userName: 'Anita Desai',
    rating: 5,
    comment: 'Love the organic quality. Use it daily in my cooking and also make turmeric milk.',
    date: '2026-03-20',
    helpful: 34,
  },
  {
    id: 'r4',
    productId: '7',
    userName: 'Vikram Singh',
    rating: 5,
    comment: 'Authentic Kashmiri saffron. The color and aroma are exceptional. Perfect for my restaurant.',
    date: '2026-04-01',
    helpful: 45,
  },
];

export const mockOrders: Order[] = [
  {
    id: 'ORD001',
    date: '2026-04-10',
    status: 'delivered',
    items: [
      { product: products[0], quantity: 2 },
      { product: products[2], quantity: 1 },
    ],
    total: 797,
    trackingNumber: 'TRK1234567890',
  },
  {
    id: 'ORD002',
    date: '2026-04-12',
    status: 'shipped',
    items: [
      { product: products[6], quantity: 1 },
    ],
    total: 1299,
    trackingNumber: 'TRK0987654321',
  },
  {
    id: 'ORD003',
    date: '2026-04-13',
    status: 'processing',
    items: [
      { product: products[3], quantity: 3 },
      { product: products[5], quantity: 2 },
    ],
    total: 835,
  },
];

export const featuredProducts = products.filter(p => p.tags.includes('bestseller'));

export const discountedProducts = products.filter(p => p.discount && p.discount > 0);
