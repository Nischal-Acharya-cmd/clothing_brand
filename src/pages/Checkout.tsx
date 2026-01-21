import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';

const Checkout = () => {
  const navigate = useNavigate();
  const { items, totalPrice, removeFromCart, clearCart } = useCart();
  const { isAuthenticated, user } = useAuth();
  
  const [formData, setFormData] = useState({
    email: user?.email || '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
    phone: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });

  const [isProcessing, setIsProcessing] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    clearCart();
    toast.success('Order placed successfully!');
    navigate('/');
    setIsProcessing(false);
  };

  const shippingCost = totalPrice > 500 ? 0 : 25;
  const tax = totalPrice * 0.1;
  const grandTotal = totalPrice + shippingCost + tax;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-32 pb-16 text-center">
          <h1 className="font-serif text-3xl mb-4">Your bag is empty</h1>
          <button onClick={() => navigate('/products')} className="luxury-button">
            Continue Shopping
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 lg:pt-32 pb-16 lg:pb-24">
        <div className="container mx-auto px-4 lg:px-8">
          <h1 className="font-serif text-3xl md:text-4xl text-center mb-12">Checkout</h1>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Contact */}
                <section>
                  <h2 className="text-xs tracking-[0.2em] uppercase mb-4">Contact Information</h2>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email address"
                    required
                    className="w-full px-4 py-3 bg-transparent border border-border focus:border-foreground outline-none transition-colors"
                  />
                </section>

                {/* Shipping */}
                <section>
                  <h2 className="text-xs tracking-[0.2em] uppercase mb-4">Shipping Address</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="First name"
                      required
                      className="px-4 py-3 bg-transparent border border-border focus:border-foreground outline-none transition-colors"
                    />
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Last name"
                      required
                      className="px-4 py-3 bg-transparent border border-border focus:border-foreground outline-none transition-colors"
                    />
                  </div>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Address"
                    required
                    className="w-full mt-4 px-4 py-3 bg-transparent border border-border focus:border-foreground outline-none transition-colors"
                  />
                  <div className="grid sm:grid-cols-3 gap-4 mt-4">
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="City"
                      required
                      className="px-4 py-3 bg-transparent border border-border focus:border-foreground outline-none transition-colors"
                    />
                    <input
                      type="text"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      placeholder="Postal code"
                      required
                      className="px-4 py-3 bg-transparent border border-border focus:border-foreground outline-none transition-colors"
                    />
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      required
                      className="px-4 py-3 bg-transparent border border-border focus:border-foreground outline-none transition-colors"
                    >
                      <option value="">Country</option>
                      <option value="US">United States</option>
                      <option value="UK">United Kingdom</option>
                      <option value="FR">France</option>
                      <option value="IT">Italy</option>
                      <option value="DE">Germany</option>
                    </select>
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Phone number"
                    required
                    className="w-full mt-4 px-4 py-3 bg-transparent border border-border focus:border-foreground outline-none transition-colors"
                  />
                </section>

                {/* Payment */}
                <section>
                  <h2 className="text-xs tracking-[0.2em] uppercase mb-4">Payment Details</h2>
                  <p className="text-xs text-muted-foreground mb-4">(Demo mode - no real payment)</p>
                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    placeholder="Card number"
                    required
                    className="w-full px-4 py-3 bg-transparent border border-border focus:border-foreground outline-none transition-colors"
                  />
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <input
                      type="text"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={handleInputChange}
                      placeholder="MM/YY"
                      required
                      className="px-4 py-3 bg-transparent border border-border focus:border-foreground outline-none transition-colors"
                    />
                    <input
                      type="text"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleInputChange}
                      placeholder="CVV"
                      required
                      className="px-4 py-3 bg-transparent border border-border focus:border-foreground outline-none transition-colors"
                    />
                  </div>
                </section>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="luxury-button-filled w-full disabled:opacity-50"
                >
                  {isProcessing ? 'Processing...' : `Pay $${grandTotal.toLocaleString()}`}
                </button>
              </form>
            </div>

            {/* Order Summary */}
            <div className="lg:pl-8 lg:border-l border-border">
              <h2 className="text-xs tracking-[0.2em] uppercase mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-8">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-4">
                    <div className="w-20 h-28 bg-secondary flex-shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif text-sm truncate">{item.product.name}</h4>
                      <p className="text-xs text-muted-foreground capitalize">{item.product.category}</p>
                      {item.size && <p className="text-xs text-muted-foreground">Size: {item.size}</p>}
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      <p className="text-sm mt-1">${(item.product.price * item.quantity).toLocaleString()}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="p-1 text-muted-foreground hover:text-foreground transition-colors self-start"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t border-border pt-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{shippingCost === 0 ? 'Complimentary' : `$${shippingCost}`}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax (est.)</span>
                  <span>${tax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-lg font-serif pt-3 border-t border-border">
                  <span>Total</span>
                  <span>${grandTotal.toLocaleString()}</span>
                </div>
              </div>

              {totalPrice < 500 && (
                <p className="text-xs text-muted-foreground mt-4">
                  Add ${(500 - totalPrice).toLocaleString()} more for complimentary shipping
                </p>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Checkout;
