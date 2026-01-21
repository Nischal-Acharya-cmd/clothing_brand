import { useState } from 'react';
import { Menu, X, Search, ShoppingBag, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { categories } from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import { useSearch } from '@/contexts/SearchContext';
import { useAuth } from '@/contexts/AuthContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();
  const { setIsSearchOpen } = useSearch();
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Top bar */}
        <div className="hidden lg:flex items-center justify-center py-2 border-b border-border text-xs tracking-[0.2em] text-muted-foreground">
          COMPLIMENTARY SHIPPING ON ORDERS OVER $500
        </div>
        
        {/* Main header */}
        <div className="flex items-center justify-between py-4 lg:py-6">
          {/* Mobile menu button */}
          <button 
            className="lg:hidden p-2 -ml-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link to="/" className="absolute left-1/2 -translate-x-1/2 lg:relative lg:left-0 lg:translate-x-0">
            <h1 className="font-serif text-2xl lg:text-3xl tracking-[0.15em] font-medium">
              MAISON
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {categories.slice(0, 6).map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${category.slug}`}
                className="luxury-link text-foreground"
              >
                {category.name}
              </Link>
            ))}
          </nav>

          {/* Right icons */}
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSearchOpen(true)} className="p-2 hover:opacity-70 transition-opacity" aria-label="Search">
              <Search size={20} />
            </button>
            <div className="relative">
              {!isAuthenticated ? (
                <button onClick={() => navigate('/login')} className="p-2 hover:opacity-70 transition-opacity hidden sm:block" aria-label="Account">
                  <User size={20} />
                </button>
              ) : (
                <>
                  <button onClick={() => setIsAccountOpen(!isAccountOpen)} className="p-2 hover:opacity-70 transition-opacity hidden sm:block" aria-label="Account">
                    <User size={20} />
                  </button>
                  {isAccountOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded shadow-lg p-3 z-50">
                      <div className="text-sm mb-2">
                        <div className="font-medium">{user?.name}</div>
                        <div className="text-xs text-muted-foreground truncate">{user?.email}</div>
                      </div>
                      <div className="border-t border-border pt-2">
                        <button
                          onClick={() => { setIsAccountOpen(false); navigate('/account'); }}
                          className="w-full text-left py-2 text-sm hover:bg-secondary/50 rounded"
                        >
                          Profile
                        </button>
                        <button
                          onClick={() => { setIsAccountOpen(false); logout(); navigate('/'); }}
                          className="w-full text-left py-2 text-sm hover:bg-secondary/50 rounded"
                        >
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
            <button onClick={() => setIsCartOpen(true)} className="p-2 hover:opacity-70 transition-opacity relative" aria-label="Shopping bag">
              <ShoppingBag size={20} />
              <span className="absolute top-1 right-1 w-4 h-4 bg-foreground text-background text-[10px] flex items-center justify-center">
                {totalItems}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div 
        className={`lg:hidden fixed inset-0 top-[65px] bg-background z-40 transition-transform duration-300 ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <nav className="flex flex-col p-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/products?category=${category.slug}`}
              className="py-4 text-lg font-serif tracking-wide border-b border-border"
              onClick={() => setIsMenuOpen(false)}
            >
              {category.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
