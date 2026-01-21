import { useState } from 'react';
import { X, Minus, Plus } from 'lucide-react';
import { useQuickView } from '@/contexts/QuickViewContext';
import { useCart } from '@/contexts/CartContext';
import { useNavigate } from 'react-router-dom';
import { Dialog, DialogContent } from '@/components/ui/dialog';

const sizes = ['XS', 'S', 'M', 'L', 'XL'];

const QuickViewModal = () => {
  const { isOpen, product, closeQuickView } = useQuickView();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize);
    closeQuickView();
  };

  const handleViewDetails = () => {
    closeQuickView();
    navigate(`/product/${product.id}`);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && closeQuickView()}>
      <DialogContent className="sm:max-w-4xl p-0 gap-0 overflow-hidden">
        <div className="grid md:grid-cols-2">
          {/* Image */}
          <div className="aspect-[3/4] bg-secondary">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="p-6 md:p-8 flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">
                  {product.category}
                </p>
                <h2 className="font-serif text-2xl md:text-3xl">{product.name}</h2>
              </div>
            </div>

            <p className="text-xl font-serif mb-6">${product.price.toLocaleString()}</p>

            {product.description && (
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {product.description}
              </p>
            )}

            {/* Size Selection */}
            <div className="mb-6">
              <p className="text-xs tracking-[0.15em] uppercase mb-3">Size</p>
              <div className="flex gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-10 h-10 border text-sm transition-all ${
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
            <div className="mb-6">
              <p className="text-xs tracking-[0.15em] uppercase mb-3">Quantity</p>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border border-border flex items-center justify-center hover:bg-secondary transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 border border-border flex items-center justify-center hover:bg-secondary transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            <div className="mt-auto space-y-3">
              <button onClick={handleAddToCart} className="luxury-button-filled w-full">
                Add to Bag
              </button>
              <button onClick={handleViewDetails} className="luxury-button w-full">
                View Full Details
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default QuickViewModal;
