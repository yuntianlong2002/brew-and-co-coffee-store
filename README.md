# Brew & Co. Coffee Store

A specialty coffee bean demo store built with React, Vite, Express, and PostgreSQL.

## Features

- Browse 6 single-origin and blended coffee products
- Shopping cart with slide-out drawer
- Credit card checkout form (mock/demo mode — no real charges)
- Order confirmation page
- Simulated order confirmation email (logged to server)

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS + shadcn/ui
- **Backend**: Express 5 + Node.js
- **Database**: PostgreSQL + Drizzle ORM
- **API**: OpenAPI spec with generated React Query hooks
- **Monorepo**: pnpm workspaces

## Project Structure

```
artifacts/
  api-server/     # Express API server
  coffee-store/   # React + Vite frontend
lib/
  api-spec/       # OpenAPI spec + Orval codegen
  api-client-react/ # Generated React Query hooks
  api-zod/        # Generated Zod schemas
  db/             # Drizzle ORM schema + DB connection
```

## Getting Started

```bash
pnpm install

# Start the API server
pnpm --filter @workspace/api-server run dev

# Start the frontend
pnpm --filter @workspace/coffee-store run dev
```

## Test Checkout

Use any test card details:
- Card: `4242 4242 4242 4242`
- Expiry: any future date (e.g. `12/27`)
- CVC: any 3 digits (e.g. `123`)
