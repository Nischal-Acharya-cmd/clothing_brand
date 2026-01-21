import { useState } from 'react';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section className="py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Stay Connected
          </p>
          <h2 className="font-serif text-4xl md:text-5xl mb-6">
            Join Our World
          </h2>
          <p className="text-muted-foreground mb-10 max-w-md mx-auto">
            Subscribe to receive exclusive access to new collections, 
            private events, and stories from the House.
          </p>

          {isSubmitted ? (
            <div className="border border-foreground py-4 px-8 inline-block">
              <p className="text-sm tracking-[0.1em] uppercase">
                Thank you for subscribing
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 bg-transparent border-b border-border focus:border-foreground outline-none py-3 text-center sm:text-left placeholder:text-muted-foreground transition-colors"
              />
              <button type="submit" className="luxury-button-filled shrink-0">
                Subscribe
              </button>
            </form>
          )}

          <p className="mt-6 text-xs text-muted-foreground">
            By subscribing, you agree to our Privacy Policy and consent to receive updates.
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
