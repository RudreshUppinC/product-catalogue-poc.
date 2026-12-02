# Product Catalogue PoC

Full-stack Product Catalogue built with **Node.js + TypeScript (Express)** and **React + TypeScript (Vite)**.

## Why This Stack
- **Node.js + TypeScript:** Fast, stateless, AWS-compatible (ECS/Lambda/App Runner), and shares types cleanly with the frontend.
- **React + TypeScript (Vite):** Zero-friction local setup, clean component/token separation so creative work can swap styling without touching logic.

## Local Setup (Under 2 Minutes)

### 1. Start Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Runs on `http://localhost:3000` by default.

### 2. Start Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Runs on `http://localhost:5173` by default.

## Running Tests & Typechecks

```bash
# Backend
cd backend && npm test && npm run typecheck

# Frontend
cd frontend && npm test && npm run typecheck
```
