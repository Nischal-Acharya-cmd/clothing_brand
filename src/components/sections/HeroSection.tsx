const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 lg:pt-0">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1920&h=1080&fit=crop"
          alt="Fashion model in elegant attire"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-2xl">
          <p 
            className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6 opacity-0 animate-fade-in"
            style={{ animationDelay: '0.2s' }}
          >
            Spring/Summer 2026 Collection
          </p>
          
          <h1 
            className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[0.95] mb-8 opacity-0 animate-fade-in"
            style={{ animationDelay: '0.4s' }}
          >
            The Art of
            <br />
            <span className="italic">Timeless</span>
            <br />
            Elegance
          </h1>
          
          <p 
            className="text-lg md:text-xl text-muted-foreground max-w-md mb-10 leading-relaxed opacity-0 animate-fade-in"
            style={{ animationDelay: '0.6s' }}
          >
            Discover a collection where heritage meets contemporary vision. 
            Crafted for those who appreciate the extraordinary.
          </p>
          
          <div 
            className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-in"
            style={{ animationDelay: '0.8s' }}
          >
            <a href="#collections" className="luxury-button text-center">
              Explore Collection
            </a>
            <a href="#story" className="luxury-link py-3 text-center sm:text-left">
              Discover Our Story
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-fade-in" style={{ animationDelay: '1.2s' }}>
        <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Scroll</span>
        <div className="w-px h-12 bg-border relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-foreground animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
