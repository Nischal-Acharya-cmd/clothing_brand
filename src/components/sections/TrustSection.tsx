const brands = [
  "VOGUE",
  "HARPER'S BAZAAR",
  "ELLE",
  "W MAGAZINE",
  "VANITY FAIR",
  "GQ",
];

const TrustSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-secondary border-y border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <p className="text-center text-xs tracking-[0.3em] uppercase text-muted-foreground mb-12">
          As Featured In
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
          {brands.map((brand) => (
            <span 
              key={brand}
              className="text-xl md:text-2xl lg:text-3xl font-serif tracking-[0.1em] text-muted-foreground hover:text-foreground transition-colors cursor-default"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
