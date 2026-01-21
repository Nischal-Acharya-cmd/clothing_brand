require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');

const sample = [
  { sku: 'd1', name: 'Silk Evening Gown', price: 4500, category: 'dresses', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop', isFeatured: true },
  { sku: 'd2', name: 'Wool Midi Dress', price: 2200, category: 'dresses', image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&h=800&fit=crop' },
  { sku: 'd3', name: 'Cashmere Wrap Dress', price: 2800, category: 'dresses', image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&h=800&fit=crop', isNew: true },
  { sku: 'd4', name: 'Linen Summer Dress', price: 1600, category: 'dresses', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&h=800&fit=crop' },
  { sku: 'd5', name: 'Velvet Cocktail Dress', price: 3200, category: 'dresses', image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&h=800&fit=crop' },
  { sku: 'd6', name: 'Satin Slip Dress', price: 1900, category: 'dresses', image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&h=800&fit=crop', isNew: true },

  { sku: 'c1', name: 'Cashmere Overcoat', price: 5800, category: 'coats', image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&h=800&fit=crop', isFeatured: true },
  { sku: 'c2', name: 'Wool Trench Coat', price: 3400, category: 'coats', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=800&fit=crop' },
  { sku: 'c3', name: 'Double-Breasted Blazer Coat', price: 2900, category: 'coats', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop', isNew: true },

  { sku: 's1', name: 'Classic Wool Suit', price: 3800, category: 'suits', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop', isFeatured: true },
  { sku: 's2', name: 'Linen Summer Suit', price: 2600, category: 'suits', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&h=800&fit=crop' },

  { sku: 'k1', name: 'Cashmere Turtleneck', price: 890, category: 'knitwear', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop', isFeatured: true },
  { sku: 'k2', name: 'Merino Wool Cardigan', price: 680, category: 'knitwear', image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=800&fit=crop' },

  { sku: 'b1', name: 'Classic Leather Tote', price: 2400, category: 'bags', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=800&fit=crop', isFeatured: true },
  { sku: 'b2', name: 'Crocodile Clutch', price: 8500, category: 'bags', image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&h=800&fit=crop' },

  { sku: 'sh1', name: 'Italian Leather Pumps', price: 890, category: 'shoes', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&h=800&fit=crop', isFeatured: true },
  { sku: 'sh2', name: 'Suede Ankle Boots', price: 1200, category: 'shoes', image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&h=800&fit=crop' },

  { sku: 'j1', name: 'Diamond Tennis Bracelet', price: 12500, category: 'jewelry', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=800&fit=crop', isFeatured: true },
  { sku: 'j2', name: 'Pearl Strand Necklace', price: 4200, category: 'jewelry', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=800&fit=crop' },

  { sku: 'a1', name: 'Silk Scarf', price: 480, category: 'accessories', image: 'https://images.unsplash.com/photo-1601924921557-45e6dea0c157?w=600&h=800&fit=crop', isFeatured: true },
  { sku: 'a2', name: 'Leather Belt', price: 320, category: 'accessories', image: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600&h=800&fit=crop' },
  { sku: 'a3', name: 'Cashmere Gloves', price: 280, category: 'accessories', image: 'https://images.unsplash.com/photo-1545594861-3bef43ff2fc8?w=600&h=800&fit=crop', isNew: true }
];

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('MONGODB_URI not set');
    process.exit(1);
  }

  await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to DB, seeding products...');

  await Product.deleteMany({});
  await Product.insertMany(sample);
  console.log('Seed complete');
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
