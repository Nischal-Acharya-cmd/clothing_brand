require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('../models/User');

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error('Please set MONGODB_URI in .env');
  process.exit(1);
}

async function run() {
  await mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to MongoDB for seeding');

  const email = 'adminNischal@admin.com'.toLowerCase();
  const existing = await User.findOne({ email });
  if (existing) {
    console.log('Admin user already exists:', existing.email);
    process.exit(0);
  }

  const password = 'Nischal';
  const hash = await bcrypt.hash(password, 10);

  const admin = new User({ email, name: 'Admin Nischal', passwordHash: hash, isAdmin: true });
  await admin.save();
  console.log('Admin user created: %s / %s', email, password);
  process.exit(0);
}

run().catch(err => { console.error(err); process.exit(1); });
