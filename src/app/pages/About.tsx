import { Award, Users, Leaf, Truck } from 'lucide-react';

export function About() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden bg-zinc-900 py-20 md:py-32">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1596434300655-e48d3ff3ecbc?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/60 via-zinc-900/80 to-zinc-900"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-7xl font-bold mb-6 text-white">Our Story</h1>
          <p className="text-lg md:text-2xl text-zinc-300 max-w-3xl mx-auto leading-relaxed">
            Bringing the authentic flavors of India to your kitchen since 2020. We are passionate about
            delivering the finest, freshest spices directly from the heart of India.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  SpiceHaven was born from a simple yet powerful idea: everyone deserves access to
                  authentic, high-quality spices that bring the true taste of India to their homes.
                </p>
                <p>
                  We work directly with farmers and cooperatives across India, from the cardamom
                  hills of Kerala to the saffron fields of Kashmir, ensuring fair prices for
                  producers and uncompromising quality for our customers.
                </p>
                <p>
                  Every spice we sell is carefully selected, tested for purity, and packaged with
                  care to preserve its aroma and flavor. We believe that great cooking starts with
                  great ingredients.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1596040033229-a0b83e7f3513?w=800&q=80"
                alt="Spices"
                className="rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-card border border-border rounded-2xl p-6 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Premium Quality</h3>
              <p className="text-muted-foreground">
                Only the finest spices make it to our collection. Every product is tested for
                purity and authenticity.
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-6 text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Fair Trade</h3>
              <p className="text-muted-foreground">
                We work directly with farmers, ensuring fair compensation and sustainable farming
                practices.
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-6 text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3">Organic Options</h3>
              <p className="text-muted-foreground">
                We offer a wide range of certified organic spices for health-conscious customers.
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-6 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Fast Delivery</h3>
              <p className="text-muted-foreground">
                Fresh spices delivered to your doorstep within 2-3 days across India.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-5xl font-bold text-primary mb-2">50K+</p>
              <p className="text-muted-foreground">Happy Customers</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-primary mb-2">100+</p>
              <p className="text-muted-foreground">Premium Products</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-primary mb-2">15+</p>
              <p className="text-muted-foreground">States Covered</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-primary mb-2">4.8★</p>
              <p className="text-muted-foreground">Average Rating</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
