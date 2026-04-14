# Technical Implementation Guide

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx          # Desktop header with search, cart, profile
│   │   │   ├── MobileNav.tsx       # Bottom navigation (mobile-only)
│   │   │   └── RootLayout.tsx      # Main layout wrapper with Outlet
│   │   ├── products/
│   │   │   └── ProductCard.tsx     # Reusable product display card
│   │   ├── ui/                     # Radix UI components (pre-installed)
│   │   └── figma/                  # Figma import components
│   ├── contexts/
│   │   ├── AuthContext.tsx         # User authentication state
│   │   ├── CartContext.tsx         # Shopping cart management
│   │   ├── WishlistContext.tsx     # Wishlist management
│   │   └── ThemeContext.tsx        # Light/dark mode
│   ├── data/
│   │   └── mockData.ts             # Mock products, orders, reviews
│   ├── pages/
│   │   ├── Home.tsx                # Landing page
│   │   ├── ProductListing.tsx      # Browse products
│   │   ├── ProductDetail.tsx       # Single product view
│   │   ├── Cart.tsx                # Shopping cart
│   │   ├── Checkout.tsx            # Checkout flow
│   │   ├── Login.tsx               # User login
│   │   ├── Signup.tsx              # User registration
│   │   ├── Profile.tsx             # User profile
│   │   ├── OrderHistory.tsx        # Past orders
│   │   ├── Wishlist.tsx            # Saved items
│   │   ├── About.tsx               # About page
│   │   └── Contact.tsx             # Contact form
│   ├── routes.tsx                  # React Router configuration
│   └── App.tsx                     # Root component with providers
├── styles/
│   ├── fonts.css                   # Google Fonts imports
│   ├── theme.css                   # CSS variables & colors
│   ├── tailwind.css                # Tailwind directives
│   └── index.css                   # Global styles
└── imports/                        # Figma imported assets
```

## Database Schema (For Supabase Integration)

### Products Table
```sql
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  original_price DECIMAL(10, 2),
  image_url TEXT NOT NULL,
  description TEXT NOT NULL,
  rating DECIMAL(3, 2) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  in_stock BOOLEAN DEFAULT true,
  weight TEXT NOT NULL,
  tags TEXT[],
  discount INTEGER,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Orders Table
```sql
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  order_number TEXT UNIQUE NOT NULL,
  status TEXT NOT NULL, -- 'pending', 'processing', 'shipped', 'delivered', 'cancelled'
  items JSONB NOT NULL,
  subtotal DECIMAL(10, 2) NOT NULL,
  shipping DECIMAL(10, 2) NOT NULL,
  total DECIMAL(10, 2) NOT NULL,
  payment_method TEXT NOT NULL,
  shipping_address JSONB NOT NULL,
  tracking_number TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Reviews Table
```sql
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID REFERENCES products(id),
  user_id UUID REFERENCES users(id),
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL,
  helpful_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Wishlist Table
```sql
CREATE TABLE wishlist (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  product_id UUID REFERENCES products(id),
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);
```

## API Endpoints (Supabase Edge Functions)

### Authentication
```typescript
POST /auth/signup
POST /auth/login
POST /auth/logout
GET /auth/user
```

### Products
```typescript
GET /api/products              # List all products
GET /api/products/:id          # Get single product
GET /api/products/category/:category  # Filter by category
GET /api/products/search?q=    # Search products
```

### Cart & Orders
```typescript
POST /api/orders               # Create new order
GET /api/orders                # Get user's orders
GET /api/orders/:id            # Get order details
PATCH /api/orders/:id          # Update order status
```

### Reviews
```typescript
GET /api/products/:id/reviews  # Get product reviews
POST /api/reviews              # Create review
PATCH /api/reviews/:id         # Update review
DELETE /api/reviews/:id        # Delete review
```

### Wishlist
```typescript
GET /api/wishlist              # Get user's wishlist
POST /api/wishlist             # Add to wishlist
DELETE /api/wishlist/:id       # Remove from wishlist
```

## State Management

### CartContext API
```typescript
interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartCount: () => number;
}
```

### WishlistContext API
```typescript
interface WishlistContextType {
  items: Product[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  toggleWishlist: (product: Product) => void;
}
```

### AuthContext API
```typescript
interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string, phone: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}
```

## Integration Steps

### 1. Connect Supabase

From Make settings page:
1. Connect Supabase project
2. The following files will be auto-generated:
   - `supabase/functions/server/kv_store.tsx`
   - `supabase/functions/server/index.tsx`
   - `utils/supabase/info.tsx`

### 2. Update Contexts to Use Supabase

Replace mock implementations in:
- `src/app/contexts/AuthContext.tsx`
- API calls in page components

### 3. Payment Integration

Add to Supabase Edge Functions:
```typescript
// supabase/functions/server/index.tsx
import { createClient } from '@supabase/supabase-js';

export async function createPaymentOrder(orderData) {
  // Integrate with Razorpay or Stripe
  const razorpay = new Razorpay({
    key_id: Deno.env.get('RAZORPAY_KEY_ID'),
    key_secret: Deno.env.get('RAZORPAY_KEY_SECRET'),
  });

  // Create order and return payment details
}
```

### 4. Environment Variables

Add to Supabase settings page:
```
RAZORPAY_KEY_ID=your_key_here
RAZORPAY_KEY_SECRET=your_secret_here
SMTP_HOST=smtp.gmail.com
SMTP_USER=your_email
SMTP_PASS=your_password
```

## TypeScript Interfaces

### Product
```typescript
interface Product {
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
```

### Order
```typescript
interface Order {
  id: string;
  date: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  items: { product: Product; quantity: number }[];
  total: number;
  trackingNumber?: string;
}
```

### User
```typescript
interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
}
```

## Performance Optimizations

### Current Implementations
1. **Lazy Loading**: Images use `loading="lazy"`
2. **Memoization**: `useMemo` for filtered products
3. **LocalStorage**: Cart and wishlist persist locally
4. **Code Splitting**: Route-based splitting with React Router

### Future Optimizations
1. **Image Optimization**: Use CDN for product images
2. **Infinite Scroll**: For product listings
3. **Service Worker**: For offline support
4. **Bundle Analysis**: Optimize chunk sizes

## Testing Checklist

- [ ] User can browse products
- [ ] Search and filters work correctly
- [ ] Add to cart functionality
- [ ] Cart persistence across sessions
- [ ] Wishlist functionality
- [ ] Checkout flow completes
- [ ] Authentication works
- [ ] Dark mode toggle
- [ ] Mobile navigation
- [ ] Responsive design on all breakpoints
- [ ] Form validations
- [ ] Toast notifications
- [ ] Order history displays correctly

## Deployment Steps

### Prerequisites
1. Supabase project connected
2. Environment variables configured
3. Payment gateway integrated

### Build & Deploy
```bash
# Build for production
pnpm build

# Deploy to your hosting (handled by Make)
```

### Post-Deployment
1. Test all user flows
2. Monitor error logs
3. Set up analytics
4. Configure SEO meta tags
5. Enable SSL certificate

## Troubleshooting

### Common Issues

**Cart not persisting:**
- Check localStorage is enabled
- Verify CartProvider wraps the app

**Images not loading:**
- Check Unsplash API
- Verify image URLs are valid

**Routing issues:**
- Ensure RouterProvider is properly configured
- Check route definitions in routes.tsx

**Context errors:**
- Verify all providers are in App.tsx
- Check hook usage within provider scope

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility

- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Focus visible states
- Screen reader friendly

---

For questions or issues, refer to the main PROJECT_OVERVIEW.md
