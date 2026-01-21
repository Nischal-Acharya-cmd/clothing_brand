# Elegance Essentials - Server

This folder contains a minimal Express + Mongoose API for managing products.

Setup

1. Copy `.env.example` to `.env` and set `MONGODB_URI`.
2. Install dependencies:

```bash
cd server
npm install
```

3. Seed sample products (optional):

```bash
npm run seed
```

4. Run in dev mode:

```bash
npm run dev
```

API Endpoints

- `GET /api/products` - list products
- `GET /api/products/:id` - get single product
- `POST /api/products` - create product
- `PUT /api/products/:id` - update product
- `DELETE /api/products/:id` - delete product

Notes

- The frontend `src/services/productService.ts` can be updated to call this API when ready.
