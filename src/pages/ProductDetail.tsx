import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { getProductById, getProductsByCategory, Product } from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import { Minus, Plus, Heart, Share2 } from 'lucide-react';
import ProductCard from '@/components/products/ProductCard';

const sizes = ['XS', 'S', 'M', 'L', 'XL'];

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = id ? getProductById(id) : undefined;
  
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'details' | 'shipping'>('description');

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-32 pb-16 text-center">
          <h1 className="font-serif text-3xl mb-4">Product Not Found</h1>
          <button onClick={() => navigate('/products')} className="luxury-button">
            Back to Shop
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  const relatedProducts = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 lg:pt-32 pb-16 lg:pb-24">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Breadcrumb */}
          <nav className="text-xs tracking-[0.1em] uppercase text-muted-foreground mb-8">
            <button onClick={() => navigate('/')} className="hover:text-foreground transition-colors">
              Home
            </button>
            <span className="mx-2">/</span>
            <button onClick={() => navigate('/products')} className="hover:text-foreground transition-colors">
              Shop
            </button>
            <span className="mx-2">/</span>
            <button 
              onClick={() => navigate(`/products?category=${product.category}`)} 
              className="hover:text-foreground transition-colors capitalize"
            >
              {product.category}
            </button>
            <span className="mx-2">/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>

          {/* Product Section */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 mb-20">
            {/* Image */}
            <div className="aspect-[3/4] bg-secondary overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Details */}
            <div className="lg:py-8">
              <div className="flex items-center gap-3 mb-4">
                {product.isNew && (
                  <span className="text-xs tracking-[0.2em] uppercase px-2 py-1 bg-foreground text-background">
                    New
                  </span>
                )}
                <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground capitalize">
                  {product.category}
                </span>
              </div>

              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6">
                {product.name}
              </h1>

              <p className="text-2xl font-serif mb-8">
                ${product.price.toLocaleString()}
              </p>

              <p className="text-muted-foreground leading-relaxed mb-8">
                {product.description || 
                  'Crafted with meticulous attention to detail, this piece embodies the essence of timeless luxury. Made from the finest materials, it represents the pinnacle of contemporary fashion design.'}
              </p>

              {/* Size Selection */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs tracking-[0.15em] uppercase">Size</p>
                  <button className="text-xs text-muted-foreground underline">Size Guide</button>
                </div>
                <div className="flex gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 border text-sm transition-all ${
                        selectedSize === size
                          ? 'bg-foreground text-background border-foreground'
                          : 'border-border hover:border-foreground'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-8">
                <p className="text-xs tracking-[0.15em] uppercase mb-3">Quantity</p>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 border border-border flex items-center justify-center hover:bg-secondary transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-8 text-center text-lg">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 border border-border flex items-center justify-center hover:bg-secondary transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 mb-8">
                <button onClick={handleAddToCart} className="luxury-button-filled flex-1">
                  Add to Bag
                </button>
                <button className="w-12 h-12 border border-border flex items-center justify-center hover:bg-secondary transition-colors">
                  <Heart size={18} />
                </button>
                <button className="w-12 h-12 border border-border flex items-center justify-center hover:bg-secondary transition-colors">
                  <Share2 size={18} />
                </button>
              </div>

              {/* Info Tabs */}
              <div className="border-t border-border pt-8">
                <div className="flex gap-6 mb-6">
                  {(['description', 'details', 'shipping'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`text-xs tracking-[0.15em] uppercase pb-2 border-b-2 transition-colors ${
                        activeTab === tab
                          ? 'border-foreground text-foreground'
                          : 'border-transparent text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <div className="text-sm text-muted-foreground leading-relaxed">
                  {activeTab === 'description' && (
                    <p>
                      This exquisite piece is crafted from the finest materials, ensuring both 
                      comfort and durability. The design reflects a perfect balance of contemporary 
                      aesthetics and timeless elegance, making it a versatile addition to any wardrobe.
                    </p>
                  )}
                  {activeTab === 'details' && (
                    <ul className="space-y-2">
                      <li>• Premium quality fabric</li>
                      <li>• Handcrafted finishing</li>
                      <li>• Made in Italy</li>
                      <li>• Dry clean only</li>
                    </ul>
                  )}
                  {activeTab === 'shipping' && (
                    <div className="space-y-2">
                      <p>Complimentary shipping on orders over $500.</p>
                      <p>Standard delivery: 3-5 business days</p>
                      <p>Express delivery: 1-2 business days</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section>
              <h2 className="font-serif text-2xl md:text-3xl text-center mb-10">
                You May Also Like
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
                {relatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;
