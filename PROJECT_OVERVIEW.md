# SpiceHaven - Premium Spice eCommerce Platform

A modern, mobile-first eCommerce website for selling premium Indian spices online, built with React, TypeScript, and Tailwind CSS.

## 🎨 Design Features

### Visual Design
- **Distinctive Aesthetic**: Warm, spice-inspired color palette (saffron, turmeric, chili red, earthy tones)
- **Premium Typography**: Playfair Display (headings) + Manrope (body text)
- **Mobile-First**: Optimized for smartphone users with bottom navigation
- **Smooth Animations**: Motion library for delightful micro-interactions
- **Dark Mode**: Full dark mode support with toggle

### Color Palette
- **Saffron**: #F4A261 (Primary)
- **Chili Red**: #E76F51 (Secondary)
- **Turmeric**: #E9C46A (Accent)
- **Cream**: #FFF8F0 (Background)
- **Earth**: #3D2817 (Text)

## 📱 Pages & Features

### Customer-Facing Pages
1. **Home Page**
   - Hero banner with gradient background
   - Category browsing (6 categories)
   - Featured products carousel
   - Special offers section
   - "Why Choose Us" benefits

2. **Product Listing Page**
   - Advanced search functionality
   - Category filters
   - Price range filters
   - Sort options (popularity, price, rating)
   - Responsive grid layout

3. **Product Detail Page**
   - High-quality product images
   - Rating and reviews display
   - Quantity selector
   - Add to cart / Buy now actions
   - Related products section
   - Customer reviews with ratings

4. **Shopping Cart**
   - Item management (add/remove/update quantity)
   - Real-time price calculations
   - Shipping cost display
   - Free shipping threshold (₹500+)
   - Persistent cart (localStorage)

5. **Checkout Page**
   - Delivery information form
   - Multiple payment options:
     - UPI Payment
     - Credit/Debit Card
     - Cash on Delivery (COD)
   - Order summary
   - Form validation

6. **Authentication**
   - Login page with password visibility toggle
   - Signup page with validation
   - Mock authentication (ready for Supabase integration)
   - Session persistence

7. **User Profile**
   - Personal information display
   - Sidebar navigation
   - Edit profile option

8. **Order History**
   - Order listing with status
   - Order tracking information
   - Order details view
   - Status indicators (Processing, Shipped, Delivered)

9. **Wishlist**
   - Save favorite products
   - Persistent storage
   - Quick add to cart from wishlist

10. **About Us**
    - Company story
    - Core values
    - Statistics showcase
    - Visual storytelling

11. **Contact Us**
    - Contact form with validation
    - Contact information (email, phone, address)
    - Business hours
    - Social media links

## 🛠️ Technical Features

### State Management
- **CartContext**: Shopping cart state with localStorage persistence
- **WishlistContext**: Wishlist management with localStorage
- **AuthContext**: User authentication state
- **ThemeContext**: Light/dark mode toggle

### Components Architecture
```
src/app/
├── components/
│   ├── layout/
│   │   ├── Header.tsx (Desktop navigation)
│   │   ├── MobileNav.tsx (Bottom navigation bar)
│   │   └── RootLayout.tsx (Main layout wrapper)
│   ├── products/
│   │   └── ProductCard.tsx (Reusable product card)
│   └── ui/ (Radix UI components)
├── pages/ (All route pages)
├── contexts/ (React contexts)
├── data/
│   └── mockData.ts (Mock products, categories, orders)
└── routes.tsx (React Router configuration)
```

### Routing
- React Router v7 with Data Mode pattern
- Nested routes for profile section
- Protected routes (ready for auth)

### Styling
- Tailwind CSS v4
- Custom CSS variables for theming
- Responsive design (mobile-first)
- Smooth transitions and animations

### Performance Optimizations
- Lazy loading for images
- useMemo for filtered products
- localStorage for persistence
- Optimized re-renders

## 🌟 Advanced Features Implemented

### Mobile Optimization
- ✅ Bottom navigation bar (thumb-friendly)
- ✅ Touch-friendly buttons and cards
- ✅ Responsive grid layouts
- ✅ Mobile-optimized forms

### User Experience
- ✅ Real-time search and filtering
- ✅ Toast notifications (Sonner)
- ✅ Smooth page transitions
- ✅ Interactive product cards
- ✅ Wishlist heart animation
- ✅ Quantity stepper controls
- ✅ Empty state illustrations

### Product Features
- ✅ Rating and review system
- ✅ Discount badges
- ✅ Stock status indicators
- ✅ Product tags and categories
- ✅ Related products suggestions

### Shopping Features
- ✅ Add to cart animations
- ✅ Cart badge counters
- ✅ Free shipping calculator
- ✅ Order summary
- ✅ Multiple payment methods
- ✅ Order tracking system

## 🔄 Ready for Backend Integration

The application is structured to easily integrate with Supabase:

### When Supabase is Connected:
1. **Authentication**
   - Replace mock login/signup with Supabase Auth
   - JWT token management
   - Session handling

2. **Database**
   - Products table
   - Orders table
   - Users table
   - Reviews table

3. **API Integration**
   - Replace mock data with real API calls
   - Real-time updates
   - Server-side validation

4. **Payment Processing**
   - Integrate Razorpay/Stripe via Supabase Edge Functions
   - Secure payment handling
   - Order confirmation emails

## 📦 Mock Data Included

- 12 Premium products with realistic details
- 6 Product categories
- 4 Customer reviews
- 3 Mock orders with different statuses
- Product images from Unsplash

## 🎯 Current State

**Status**: ✅ Frontend Complete - Ready for Backend Integration

The application is fully functional with mock data and ready for production once connected to:
- Supabase (for backend)
- Payment gateway (Razorpay/Stripe)
- Email service (for notifications)

## 🚀 Next Steps

To make this production-ready:

1. **Connect Supabase** from Make settings page
2. **Add Payment Gateway** API keys in Supabase settings
3. **Set up Email Service** for order confirmations
4. **Upload Real Products** and images
5. **Configure Domain** for production deployment

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (Bottom nav, stacked layouts)
- **Tablet**: 768px - 1024px (Grid layouts)
- **Desktop**: > 1024px (Full navigation, multi-column)

## 🎨 Design Philosophy

This project avoids generic "AI slop" aesthetics by:
- Using distinctive, contextual fonts (no Inter/Roboto)
- Warm, spice-inspired color palette (no purple gradients)
- Asymmetric, bold layouts
- Meaningful animations and transitions
- Cultural authenticity in design choices

## 💡 Features Showcase

### What Makes This Special:
1. **Cultural Authenticity**: Design reflects Indian spice culture
2. **Premium Feel**: Luxury aesthetics for premium products
3. **Mobile Excellence**: True mobile-first experience
4. **Smooth UX**: Delightful animations and transitions
5. **Complete Solution**: All essential eCommerce features included

---

Built with ❤️ using React, TypeScript, Tailwind CSS, and Motion
