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
  { id: 'fruits-veg', name: 'Fruits & Vegetables', image: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Red_Apple.jpg' },
  { id: 'dairy-eggs', name: 'Dairy & Eggs', image: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/Whole_Milk-Argaman_Dairy.jpg' },
  { id: 'bakery', name: 'Bakery & Bread', image: 'https://upload.wikimedia.org/wikipedia/commons/7/79/Vegan_no-knead_whole_wheat_bread_loaf%2C_sliced%2C_September_2010.jpg' },
  { id: 'meat-seafood', name: 'Meat & Seafood', image: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Raw_salmon_fillets.jpg' },
  { id: 'snacks', name: 'Snacks & Drinks', image: 'https://upload.wikimedia.org/wikipedia/commons/7/7d/Liat_Portal_for_Foodie_Disorder_-_Mixed_nuts_and_dried_fruit.jpg' },
  { id: 'household', name: 'Household', image: 'https://upload.wikimedia.org/wikipedia/commons/c/cd/Afwasmiddel_Una_Aldi.JPG' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Red Gala Apples',
    category: 'fruits-veg',
    price: 150,
    originalPrice: 180,
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Red_Apple.jpg',
    description: 'Crisp, sweet and juicy Red Gala apples. Perfect for snacking or backing.',
    rating: 4.8,
    reviewCount: 234,
    inStock: true,
    weight: '1kg',
    tags: ['fresh', 'organic', 'bestseller'],
    discount: 16,
  },
  {
    id: '2',
    name: 'Fresh Organic Spinach',
    category: 'fruits-veg',
    price: 40,
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/Spinach_leaves.jpg',
    description: 'Tender baby spinach leaves, rich in iron and vitamins. Farm fresh.',
    rating: 4.6,
    reviewCount: 189,
    inStock: true,
    weight: '250g',
    tags: ['organic', 'green'],
  },
  {
    id: '3',
    name: 'Farm Fresh Whole Milk',
    category: 'dairy-eggs',
    price: 65,
    originalPrice: 75,
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/Whole_Milk-Argaman_Dairy.jpg',
    description: 'Pure, pasteurized whole milk from local dairy farms. No preservatives.',
    rating: 4.9,
    reviewCount: 567,
    inStock: true,
    weight: '1L',
    tags: ['essential', 'bestseller'],
    discount: 13,
  },
  {
    id: '4',
    name: 'Whole Wheat Bread',
    category: 'bakery',
    price: 45,
    image: 'https://upload.wikimedia.org/wikipedia/commons/7/79/Vegan_no-knead_whole_wheat_bread_loaf%2C_sliced%2C_September_2010.jpg',
    description: 'Freshly baked 100% whole wheat bread. Soft and nutritious.',
    rating: 4.7,
    reviewCount: 145,
    inStock: true,
    weight: '400g',
    tags: ['daily', 'bakery'],
  },
  {
    id: '5',
    name: 'Organic Brown Eggs',
    category: 'dairy-eggs',
    price: 90,
    originalPrice: 110,
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/dd/Eggs_in_basket_2020_G1.jpg',
    description: 'Farm-raised, antibiotic-free organic brown eggs. Pack of 6.',
    rating: 4.8,
    reviewCount: 203,
    inStock: true,
    weight: '6 units',
    tags: ['organic', 'protein'],
    discount: 18,
  },
  {
    id: '6',
    name: 'Sourdough Baguette',
    category: 'bakery',
    price: 85,
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/Whole_wheat_sourdough_baguettes_%285486110103%29.jpg',
    description: 'Crusty on the outside, soft on the inside. Authentic sourdough recipe.',
    rating: 4.5,
    reviewCount: 178,
    inStock: true,
    weight: '250g',
    tags: ['artisan', 'bakery'],
  },
  {
    id: '7',
    name: 'Chicken Breast Boneless',
    category: 'meat-seafood',
    price: 350,
    originalPrice: 400,
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/Raw_chicken_slices.jpg',
    description: 'Fresh, lean, and tender boneless chicken breast. Vacuum packed.',
    rating: 4.8,
    reviewCount: 89,
    inStock: true,
    weight: '500g',
    tags: ['fresh-meat', 'protein'],
    discount: 12,
  },
  {
    id: '8',
    name: 'Wild Caught Salmon',
    category: 'meat-seafood',
    price: 799,
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Raw_salmon_fillets.jpg',
    description: 'Premium wild-caught salmon fillet. High in Omega-3.',
    rating: 4.9,
    reviewCount: 234,
    inStock: true,
    weight: '250g',
    tags: ['premium', 'seafood'],
  },
  {
    id: '9',
    name: 'Mixed Salted Nuts',
    category: 'snacks',
    price: 299,
    image: 'https://upload.wikimedia.org/wikipedia/commons/7/7d/Liat_Portal_for_Foodie_Disorder_-_Mixed_nuts_and_dried_fruit.jpg',
    description: 'A crunchy blend of almonds, cashews, and walnuts. Lightly salted.',
    rating: 4.4,
    reviewCount: 156,
    inStock: true,
    weight: '200g',
    tags: ['snack', 'healthy'],
  },
  {
    id: '10',
    name: 'Sparkling Lemonade',
    category: 'snacks',
    price: 95,
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Sparkling_Ice_Lemonade_Flavored_Water.jpg',
    description: 'Refreshing sparkling lemonade with real fruit extract.',
    rating: 4.3,
    reviewCount: 98,
    inStock: true,
    weight: '500ml',
    tags: ['drink', 'refreshing'],
  },
  {
    id: '11',
    name: 'Premium Dish Soap',
    category: 'household',
    price: 120,
    originalPrice: 150,
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/cd/Afwasmiddel_Una_Aldi.JPG',
    description: 'Tough on grease, gentle on hands. Eco-friendly formula.',
    rating: 4.5,
    reviewCount: 412,
    inStock: true,
    weight: '500ml',
    tags: ['eco-friendly', 'household'],
    discount: 20,
  },
  {
    id: '12',
    name: 'Paper Towels',
    category: 'household',
    price: 189,
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/1f/Roll_of_Paper_Towels.jpg',
    description: 'Highly absorbent 2-ply paper towels. Pack of 2 rolls.',
    rating: 4.6,
    reviewCount: 87,
    inStock: true,
    weight: '2 rolls',
    tags: ['essential', 'household'],
  },
];

export const reviews: Review[] = [
  {
    id: 'r1',
    productId: '1',
    userName: 'Anita Roy',
    rating: 5,
    comment: 'The apples are so fresh and crunchy! Best quality I have found online.',
    date: '2026-03-15',
    helpful: 23,
  },
  {
    id: 'r2',
    productId: '3',
    userName: 'Rajesh K.',
    rating: 4,
    comment: 'Good quality milk, but the delivery was a bit late today.',
    date: '2026-03-10',
    helpful: 12,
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
    total: 365,
    trackingNumber: 'TRK1234567890',
  },
];

export const featuredProducts = products.filter(p => p.tags.includes('bestseller'));

export const discountedProducts = products.filter(p => p.discount && p.discount > 0);
