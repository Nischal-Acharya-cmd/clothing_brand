export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description?: string;
  isNew?: boolean;
  isFeatured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
}

export const categories: Category[] = [
  { id: "1", name: "Dresses", slug: "dresses", description: "Elegant evening and day dresses" },
  { id: "2", name: "Coats", slug: "coats", description: "Timeless outerwear pieces" },
  { id: "3", name: "Suits", slug: "suits", description: "Refined tailoring for every occasion" },
  { id: "4", name: "Knitwear", slug: "knitwear", description: "Luxurious cashmere and wool" },
  { id: "5", name: "Bags", slug: "bags", description: "Iconic leather accessories" },
  { id: "6", name: "Shoes", slug: "shoes", description: "Handcrafted Italian footwear" },
  { id: "7", name: "Jewelry", slug: "jewelry", description: "Timeless fine jewelry pieces" },
  { id: "8", name: "Accessories", slug: "accessories", description: "Scarves, belts, and more" },
];

export const products: Product[] = [
  // Dresses
  { id: "d1", name: "Silk Evening Gown", price: 4500, category: "dresses", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop", isFeatured: true },
  { id: "d2", name: "Wool Midi Dress", price: 2200, category: "dresses", image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&h=800&fit=crop" },
  { id: "d3", name: "Cashmere Wrap Dress", price: 2800, category: "dresses", image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&h=800&fit=crop", isNew: true },
  { id: "d4", name: "Linen Summer Dress", price: 1600, category: "dresses", image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&h=800&fit=crop" },
  { id: "d5", name: "Velvet Cocktail Dress", price: 3200, category: "dresses", image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&h=800&fit=crop" },
  { id: "d6", name: "Satin Slip Dress", price: 1900, category: "dresses", image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&h=800&fit=crop", isNew: true },
  
  // Coats
  { id: "c1", name: "Cashmere Overcoat", price: 5800, category: "coats", image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&h=800&fit=crop", isFeatured: true },
  { id: "c2", name: "Wool Trench Coat", price: 3400, category: "coats", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=800&fit=crop" },
  { id: "c3", name: "Double-Breasted Blazer Coat", price: 2900, category: "coats", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop", isNew: true },
  { id: "c4", name: "Shearling Jacket", price: 6200, category: "coats", image: "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=600&h=800&fit=crop" },
  { id: "c5", name: "Camel Hair Coat", price: 4100, category: "coats", image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&h=800&fit=crop" },
  { id: "c6", name: "Leather Duster", price: 4800, category: "coats", image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600&h=800&fit=crop" },
  
  // Suits
  { id: "s1", name: "Classic Wool Suit", price: 3800, category: "suits", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop", isFeatured: true },
  { id: "s2", name: "Linen Summer Suit", price: 2600, category: "suits", image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&h=800&fit=crop" },
  { id: "s3", name: "Velvet Evening Suit", price: 4200, category: "suits", image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&h=800&fit=crop", isNew: true },
  { id: "s4", name: "Pinstripe Business Suit", price: 3200, category: "suits", image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&h=800&fit=crop" },
  { id: "s5", name: "Tuxedo Set", price: 5500, category: "suits", image: "https://images.unsplash.com/photo-1598808503746-f34c53b9323e?w=600&h=800&fit=crop" },
  { id: "s6", name: "Three-Piece Suit", price: 4000, category: "suits", image: "https://images.unsplash.com/photo-1555069519-127aadedf1ee?w=600&h=800&fit=crop" },
  
  // Knitwear
  { id: "k1", name: "Cashmere Turtleneck", price: 890, category: "knitwear", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop", isFeatured: true },
  { id: "k2", name: "Merino Wool Cardigan", price: 680, category: "knitwear", image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=800&fit=crop" },
  { id: "k3", name: "Cable Knit Sweater", price: 750, category: "knitwear", image: "https://images.unsplash.com/photo-1584670747417-594a9412fba5?w=600&h=800&fit=crop", isNew: true },
  { id: "k4", name: "Cashmere V-Neck", price: 820, category: "knitwear", image: "https://images.unsplash.com/photo-1608234808654-2a8875faa7fd?w=600&h=800&fit=crop" },
  { id: "k5", name: "Mohair Blend Pullover", price: 620, category: "knitwear", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&h=800&fit=crop" },
  { id: "k6", name: "Alpaca Wool Vest", price: 540, category: "knitwear", image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&h=800&fit=crop" },
  
  // Bags
  { id: "b1", name: "Classic Leather Tote", price: 2400, category: "bags", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=800&fit=crop", isFeatured: true },
  { id: "b2", name: "Crocodile Clutch", price: 8500, category: "bags", image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&h=800&fit=crop" },
  { id: "b3", name: "Structured Shoulder Bag", price: 3200, category: "bags", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=800&fit=crop", isNew: true },
  { id: "b4", name: "Mini Crossbody", price: 1800, category: "bags", image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=600&h=800&fit=crop" },
  { id: "b5", name: "Leather Weekender", price: 3800, category: "bags", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=800&fit=crop" },
  { id: "b6", name: "Chain Strap Flap Bag", price: 2900, category: "bags", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=800&fit=crop" },
  
  // Shoes
  { id: "sh1", name: "Italian Leather Pumps", price: 890, category: "shoes", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&h=800&fit=crop", isFeatured: true },
  { id: "sh2", name: "Suede Ankle Boots", price: 1200, category: "shoes", image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&h=800&fit=crop" },
  { id: "sh3", name: "Satin Mules", price: 680, category: "shoes", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&h=800&fit=crop", isNew: true },
  { id: "sh4", name: "Patent Leather Loafers", price: 750, category: "shoes", image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600&h=800&fit=crop" },
  { id: "sh5", name: "Strappy Sandals", price: 720, category: "shoes", image: "https://images.unsplash.com/photo-1562273138-f9c7fba5e81d?w=600&h=800&fit=crop" },
  { id: "sh6", name: "Chelsea Boots", price: 980, category: "shoes", image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&h=800&fit=crop" },
  
  // Jewelry
  { id: "j1", name: "Diamond Tennis Bracelet", price: 12500, category: "jewelry", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=800&fit=crop", isFeatured: true },
  { id: "j2", name: "Pearl Strand Necklace", price: 4200, category: "jewelry", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=800&fit=crop" },
  { id: "j3", name: "Gold Hoop Earrings", price: 1800, category: "jewelry", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=800&fit=crop", isNew: true },
  { id: "j4", name: "Sapphire Cocktail Ring", price: 8900, category: "jewelry", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=800&fit=crop" },
  { id: "j5", name: "Minimalist Cuff", price: 2400, category: "jewelry", image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&h=800&fit=crop" },
  { id: "j6", name: "Layered Chain Necklace", price: 1600, category: "jewelry", image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=600&h=800&fit=crop" },
  
  // Accessories
  { id: "a1", name: "Silk Scarf", price: 480, category: "accessories", image: "https://images.unsplash.com/photo-1601924921557-45e6dea0c157?w=600&h=800&fit=crop", isFeatured: true },
  { id: "a2", name: "Leather Belt", price: 320, category: "accessories", image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600&h=800&fit=crop" },
  { id: "a3", name: "Cashmere Gloves", price: 280, category: "accessories", image: "https://images.unsplash.com/photo-1545594861-3bef43ff2fc8?w=600&h=800&fit=crop", isNew: true },
  { id: "a4", name: "Sunglasses", price: 420, category: "accessories", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=800&fit=crop" },
  { id: "a5", name: "Wool Fedora", price: 380, category: "accessories", image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=600&h=800&fit=crop" },
  { id: "a6", name: "Leather Card Holder", price: 220, category: "accessories", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&h=800&fit=crop" },
];

export const getFeaturedProducts = () => products.filter(p => p.isFeatured);
export const getNewArrivals = () => products.filter(p => p.isNew);
export const getProductsByCategory = (categorySlug: string) => products.filter(p => p.category === categorySlug);
export const getProductById = (id: string) => products.find(p => p.id === id);
