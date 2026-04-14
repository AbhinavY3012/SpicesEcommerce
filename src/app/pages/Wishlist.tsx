import { Link } from 'react-router';
import { Heart } from 'lucide-react';
import { useWishlist } from '../contexts/WishlistContext';
import { ProductCard } from '../components/products/ProductCard';

export function Wishlist() {
  const { items } = useWishlist();

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 md:py-8">
        <div className="mb-6">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">My Wishlist</h1>
          <p className="text-muted-foreground">{items.length} items saved</p>
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} showDiscount />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Heart className="w-24 h-24 mx-auto mb-6 text-muted-foreground" />
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Your wishlist is empty</h2>
            <p className="text-muted-foreground mb-8">
              Save your favorite spices to buy them later!
            </p>
            <Link
              to="/products"
              className="inline-block px-8 py-4 bg-primary text-primary-foreground rounded-full hover:opacity-90 transition-opacity"
            >
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
