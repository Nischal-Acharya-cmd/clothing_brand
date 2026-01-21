import { useState } from 'react';
import { Link } from 'react-router-dom';
import { categories, products } from '@/data/products';
import ProductCard from '@/components/products/ProductCard';

const FeaturedCollections = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProducts = activeCategory === 'all' 
    ? products.slice(0, 12) 
    : products.filter(p => p.category === activeCategory).slice(0, 8);

  return (
    <section id="collections" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Curated Selection
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6">
            Featured Collections
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Discover pieces that define modern luxury. Each item is carefully selected 
            to represent the essence of timeless sophistication.
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveCategory('all')}
            className={`text-xs tracking-[0.15em] uppercase px-4 py-2 transition-all border ${
              activeCategory === 'all'
                ? 'bg-foreground text-background border-foreground'
                : 'bg-transparent text-foreground border-border hover:border-foreground'
            }`}
          >
            All
          </button>
          {categories.slice(0, 6).map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.slug)}
              className={`text-xs tracking-[0.15em] uppercase px-4 py-2 transition-all border ${
                activeCategory === category.slug
                  ? 'bg-foreground text-background border-foreground'
                  : 'bg-transparent text-foreground border-border hover:border-foreground'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View all button */}
        <div className="text-center mt-16">
          <Link to="/products" className="luxury-button">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;
