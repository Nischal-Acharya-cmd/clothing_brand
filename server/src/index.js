require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');

const productsRouter = require('./routes/products');
const authRouter = require('./routes/auth');
const uploadsRouter = require('./routes/uploads');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(morgan('dev'));
app.use(cors());
app.use(express.json());

// Decode JWT (if present) for all requests so routes can use req.user
const jwt = require('jsonwebtoken');
app.use((req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth) return next();
  const token = auth.replace('Bearer ', '');
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'change_this_secret');
    req.user = decoded;
  } catch (err) {
    // ignore invalid token
  }
  next();
});

// Serve uploaded files
const path = require('path');
const uploadsPath = path.resolve(__dirname, '../..', 'uploads');
app.use('/uploads', express.static(uploadsPath));

app.use('/api/uploads', uploadsRouter);
app.use('/api/products', productsRouter);
app.use('/api/auth', authRouter);

app.get('/', (req, res) => res.send({ ok: true, message: 'Elegance Essentials API' }));

// generic error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Server error' });
});

async function start() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('MONGODB_URI not set in environment');
    process.exit(1);
  }

  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
  } catch (err) {
    console.error('Failed to connect to MongoDB', err);
    process.exit(1);
  }
}

start();
