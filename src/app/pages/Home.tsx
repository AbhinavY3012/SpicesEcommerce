import { useState, useRef } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Star, TrendingUp, Sparkles, Truck, ShieldCheck, BadgeCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { categories, featuredProducts, discountedProducts } from '../data/mockData';
import { ProductCard } from '../components/products/ProductCard';

export function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      setShowLeftArrow(scrollRef.current.scrollLeft > 20);
    }
  };
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0F172A] pt-4 pb-36 md:pt-8 md:pb-52 lg:pt-12 lg:pb-72">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/products/hero_bg.png"
            className="w-full h-full object-cover opacity-60 transition-opacity duration-700"
            alt=""
          />
        </div>
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#0F172A]/60 via-[#0F172A]/30 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-2xl text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight">
                <span className="text-lime-500 tracking-tight">Fresh Groceries</span> <br />
                <span className="text-white font-cursive">Delivered to Your Door</span>
              </h1>
              <p className="hidden sm:block text-base sm:text-lg md:text-xl text-zinc-300 mb-6 sm:mb-8 max-w-xl">
                Get the freshest produce, dairy, and household essentials sourced directly from local farms.
              </p>
              <div className="hidden sm:flex flex-col sm:flex-row gap-3 sm:gap-4 justify-start">
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center space-x-2 bg-primary text-primary-foreground px-6 py-3 sm:px-8 sm:py-4 rounded-full hover:opacity-90 transition-opacity font-medium"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 border-2 border-white/20 text-white rounded-full hover:bg-white/10 transition-colors font-medium backdrop-blur-sm"
                >
                  Learn More
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="pt-12 pb-4 md:pt-20 md:pb-8 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8 md:mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-foreground tracking-tight">Shop by Category</h2>
          </div>

          <div className="relative group/category">
            {/* Scroll Arrows */}
            <AnimatePresence>
              {showLeftArrow && (
                <motion.button
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  onClick={() => scroll('left')}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 z-30 w-10 h-10 bg-background shadow-xl rounded-full flex items-center justify-center border border-border text-foreground hover:bg-primary hover:text-white transition-all hidden md:flex"
                >
                  <ChevronLeft className="w-6 h-6" />
                </motion.button>
              )}
            </AnimatePresence>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => scroll('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 z-30 w-10 h-10 bg-background shadow-xl rounded-full flex items-center justify-center border border-border text-foreground hover:bg-primary hover:text-white transition-all hidden md:flex"
            >
              <ChevronRight className="w-6 h-6 animate-pulse" />
            </motion.button>

            {/* Right Scroll Indicator (Animated Bubble) */}
            {!showLeftArrow && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="absolute -right-2 top-1/2 -translate-y-1/2 z-30 pointer-events-none md:hidden"
              >
                <div className="bg-primary text-white p-2 rounded-full shadow-lg animate-bounce">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </motion.div>
            )}

            {/* Horizontal scrollable container */}
            <div
              ref={scrollRef}
              onScroll={handleScroll}
              className="flex overflow-x-auto gap-6 sm:gap-8 lg:gap-14 pb-8 sm:pb-0 scrollbar-hide snap-x snap-mandatory lg:justify-start overflow-y-hidden scroll-smooth"
            >
              {categories.map((category: any, index) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex-none snap-center first:pl-2 last:pr-2"
                >
                  <Link
                    to={`/products?category=${category.id}`}
                    className="block group text-center w-28 md:w-36 lg:w-44"
                  >
                    <div className="relative w-24 h-24 md:w-32 lg:w-40 mx-auto mb-4">
                      {/* Ring decoration */}
                      <div className="absolute inset-0 rounded-full border border-primary/30 scale-110 group-hover:scale-125 transition-transform duration-700 border-dashed" />

                      <div className="w-full h-full rounded-full overflow-hidden border-4 border-background shadow-md group-hover:border-primary group-hover:shadow-2xl transition-all duration-300">
                        <img
                          src={category.image}
                          alt={category.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          loading="lazy"
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-center gap-1 group-hover:text-primary transition-colors">
                      <h3 className="font-bold text-xs md:text-sm lg:text-base leading-tight">
                        {category.name}
                      </h3>
                      <ArrowRight className="w-3 h-3 md:w-4 md:h-4 text-emerald-500 transform transition-all duration-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-1" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="pt-2 pb-2 md:pt-4 md:pb-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Star className="w-5 h-5 sm:w-6 sm:h-6 text-primary fill-primary" />
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Bestsellers</h2>
            </div>
            <Link to="/products" className="text-primary hover:underline font-medium flex items-center space-x-1">
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {featuredProducts.slice(0, 4).map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="pt-2 pb-2 md:pt-4 md:pb-4 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Special Offers</h2>
            </div>
            <Link to="/products?filter=discount" className="text-primary hover:underline font-medium flex items-center space-x-1">
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {discountedProducts.slice(0, 4).map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} showDiscount />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="pt-4 pb-12 md:pt-8 md:pb-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12">Why Choose GroceryHaven?</h2>
          <div className="grid grid-cols-3 gap-3 md:gap-8">
            <div className="text-center p-3 md:p-6 rounded-2xl hover:bg-muted/50 transition-colors">
              <div className="w-10 h-10 md:w-16 md:h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-2 md:mb-4">
                <BadgeCheck className="w-5 h-5 md:w-8 md:h-8" />
              </div>
              <h3 className="text-xs sm:text-sm md:text-xl font-bold">Farm Fresh</h3>
            </div>
            <div className="text-center p-3 md:p-6 rounded-2xl hover:bg-muted/50 transition-colors">
              <div className="w-10 h-10 md:w-16 md:h-16 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto mb-2 md:mb-4">
                <Truck className="w-5 h-5 md:w-8 md:h-8" />
              </div>
              <h3 className="text-xs sm:text-sm md:text-xl font-bold">Fast Delivery</h3>
            </div>
            <div className="text-center p-3 md:p-6 rounded-2xl hover:bg-muted/50 transition-colors">
              <div className="w-10 h-10 md:w-16 md:h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-2 md:mb-4">
                <ShieldCheck className="w-5 h-5 md:w-8 md:h-8" />
              </div>
              <h3 className="text-xs sm:text-sm md:text-xl font-bold">Secure Pay</h3>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
