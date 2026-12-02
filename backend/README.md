# Product Catalogue Backend (PoC)

Minimal, stateless Node.js + TypeScript (Express) backend using a layered architecture (`routes -> controllers -> services -> providers/adapters`), Zod validation, in-memory TTL caching over FakeStore API, and pluggable email delivery (`console` or `smtp`).

## Quick Start

```bash
npm install
npm run dev
```

Optionally copy `.env.example` to `.env` to customize configuration (defaults work out of the box with `ConsoleEmailProvider`).

## Scripts

- `npm run dev` — Start development server with hot reload (`tsx`)
- `npm run build` — Compile TypeScript to `dist/`
- `npm start` — Run compiled production server (`node dist/server.js`)
- `npm test` — Run Vitest + Supertest suite

## API Examples

```bash
# Health check
curl http://localhost:3000/api/health

# Top 5 highest-rated products
curl http://localhost:3000/api/products/featured

# List all categories
curl http://localhost:3000/api/categories

# Category products split into topRated (top 3) & additional
curl http://localhost:3000/api/categories/electronics/products

# Search products (title, description, category)
curl "http://localhost:3000/api/products/search?q=jacket"

# Single product detail
curl http://localhost:3000/api/products/1

# Submit product enquiry
curl -X POST http://localhost:3000/api/enquiries \
  -H "Content-Type: application/json" \
  -d '{
    "productId": 1,
    "name": "Jane Doe",
    "email": "jane@example.com",
    "phone": "+1-555-0199",
    "message": "Interested in wholesale pricing."
  }'
```
