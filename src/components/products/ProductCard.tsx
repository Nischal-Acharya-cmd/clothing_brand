import { Product } from '@/data/products';
import { useQuickView } from '@/contexts/QuickViewContext';
import { useCart } from '@/contexts/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { openQuickView } = useQuickView();
  const { addToCart } = useCart();
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <article className="group cursor-pointer">
      {/* Image container */}
      <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-foreground text-background text-[10px] tracking-[0.15em] uppercase px-3 py-1">
              New
            </span>
          )}
          {product.isFeatured && !product.isNew && (
            <span className="bg-accent text-accent-foreground text-[10px] tracking-[0.15em] uppercase px-3 py-1">
              Featured
            </span>
          )}
        </div>

        {/* Quick action: always visible on small screens, hover for larger screens */}
        <div className="absolute inset-x-0 bottom-0 p-4 transition-all duration-300 flex gap-2 sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0">
          <button
            onClick={(e) => { e.stopPropagation(); openQuickView(product); }}
            className="flex-1 luxury-button-filled text-xs"
          >
            Quick View
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); addToCart(product, 1); }}
            className="w-28 luxury-button text-xs"
          >
            Add
          </button>
        </div>
      </div>

      {/* Product info */}
      <div className="text-center">
        <h3 className="font-serif text-base mb-1 tracking-wide">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground tracking-wider">
          {formatPrice(product.price)}
        </p>
      </div>
    </article>
  );
};

export default ProductCard;
