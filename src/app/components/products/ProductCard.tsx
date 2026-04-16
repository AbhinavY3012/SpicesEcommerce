import { Link, useNavigate } from 'react-router';
import { Heart, ShoppingCart } from 'lucide-react';
import { Product } from '../../data/mockData';
import { useCart } from '../../contexts/CartContext';
import { useWishlist } from '../../contexts/WishlistContext';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
  showDiscount?: boolean;
}

export function ProductCard({ product, showDiscount }: ProductCardProps) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    navigate('/checkout');
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    toast.success(inWishlist ? 'Removed from wishlist' : 'Added to wishlist!');
  };

  return (
    <Link to={`/product/${product.id}`} className="group block h-full">
      <div className="flex flex-col h-full bg-card rounded-none overflow-hidden border border-border/50 hover:border-primary/30 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
        {/* Image Section */}
        <div className="relative aspect-square overflow-hidden bg-muted/20">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
            loading="lazy"
          />

          {/* Overlay Badges */}
          <div className="absolute top-2 left-2 sm:top-4 sm:left-4 flex flex-col gap-1 sm:gap-2">
            {product.discount && showDiscount && (
              <div className="bg-green-600 text-white text-[9px] sm:text-xs font-black px-2 py-1 sm:px-3 sm:py-1.5 rounded-full shadow-lg backdrop-blur-md">
                {product.discount}% OFF
              </div>
            )}
            {!product.inStock && (
              <div className="bg-zinc-900/90 text-white text-[9px] sm:text-xs font-bold px-2 py-1 sm:px-3 sm:py-1.5 rounded-full backdrop-blur-md">
                OUT OF STOCK
              </div>
            )}
          </div>

          {/* Floating Wishlist Button */}
          <button
            onClick={handleToggleWishlist}
            className="absolute top-2 right-2 sm:top-4 sm:right-4 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 dark:bg-zinc-800/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0"
          >
            <Heart
              className={`w-4 h-4 sm:w-5 sm:h-5 ${inWishlist ? 'fill-primary text-primary' : 'text-zinc-500'}`}
            />
          </button>

          {/* Quick Cart Button - Appears on Hover */}
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 w-9 h-9 sm:w-12 sm:h-12 bg-primary text-white rounded-none flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 disabled:opacity-50 opacity-0 group-hover:opacity-100 transform translate-y-1 sm:translate-y-2 group-hover:translate-y-0"
          >
            <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Content Section */}
        <div className="p-3 sm:p-5 flex flex-col flex-grow gap-2 sm:gap-4">
          <div className="space-y-0.5 sm:space-y-1">
            <h3 className="font-bold text-sm sm:text-lg text-foreground line-clamp-1 group-hover:text-primary transition-colors leading-tight">
              {product.name}
            </h3>
            <p className="text-[10px] sm:text-xs font-medium text-muted-foreground">{product.weight}</p>
          </div>

          <div className="mt-auto flex flex-col min-[380px]:flex-row min-[380px]:items-end justify-between gap-3">
            <div className="flex min-[380px]:flex-col items-baseline min-[380px]:items-start gap-2 min-[380px]:gap-0">
              <span className="text-base sm:text-xl font-black text-foreground">₹{product.price}</span>
              {product.originalPrice && (
                <span className="text-[10px] sm:text-xs text-muted-foreground line-through opacity-70">
                  ₹{product.originalPrice}
                </span>
              )}
            </div>

            <button
              onClick={handleBuyNow}
              disabled={!product.inStock}
              className="w-full min-[380px]:w-auto px-4 sm:px-6 py-2.5 sm:py-3 bg-emerald-600 text-white rounded-lg font-black text-[10px] sm:text-xs hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 active:scale-95 disabled:opacity-50 whitespace-nowrap"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
