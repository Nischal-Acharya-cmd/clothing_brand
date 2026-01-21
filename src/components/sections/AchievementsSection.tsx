const achievements = [
  {
    number: "100",
    suffix: "+",
    label: "Years of Excellence",
    description: "A century of crafting luxury",
  },
  {
    number: "50",
    suffix: "K+",
    label: "Happy Clients",
    description: "Worldwide satisfied customers",
  },
  {
    number: "200",
    suffix: "+",
    label: "Collections",
    description: "Seasonal masterpieces",
  },
  {
    number: "40",
    suffix: "+",
    label: "Global Boutiques",
    description: "Presence in major cities",
  },
];

const AchievementsSection = () => {
  return (
    <section id="story" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left content */}
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
              Our Legacy
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight">
              A Heritage of
              <br />
              <span className="italic">Distinction</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8 max-w-lg">
              For over a century, Maison has been synonymous with uncompromising quality 
              and timeless elegance. Our atelier combines traditional craftsmanship with 
              contemporary vision, creating pieces that transcend seasons and trends.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-10 max-w-lg">
              Every garment tells a story of dedication—from the selection of the finest 
              materials to the final hand-finished details. This is the art of luxury, 
              perfected over generations.
            </p>
            <a href="#" className="luxury-button">
              Explore Our Story
            </a>
          </div>

          {/* Right - Stats grid */}
          <div className="grid grid-cols-2 gap-6 lg:gap-8">
            {achievements.map((item, index) => (
              <div 
                key={item.label}
                className="border border-border p-6 lg:p-8 hover:border-foreground transition-colors group"
              >
                <div className="font-serif text-4xl lg:text-5xl mb-2 group-hover:text-accent transition-colors">
                  {item.number}
                  <span className="text-muted-foreground">{item.suffix}</span>
                </div>
                <h3 className="text-sm tracking-[0.1em] uppercase mb-1">
                  {item.label}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
