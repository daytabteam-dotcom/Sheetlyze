# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite + Tailwind CSS v4

## Project: Digital Templates Store

A professional storefront for selling Google Sheets templates. Currently sells:
- **Shop Management Google Sheet** — $30, one-time payment

### Architecture

- `artifacts/shop-templates/` — React + Vite frontend store
- `artifacts/api-server/` — Express backend API
- `lib/db/` — Drizzle ORM with PostgreSQL

### Features

1. **Landing page** with hero, video demo, product screenshots, features section, and CTA
2. **Paddle checkout** — Buy Now opens Paddle checkout overlay
3. **Webhook handler** at `POST /api/paddle/webhook` — records completed purchases
4. **Download page** at `/download/:token` — secure, token-gated file access
5. **Purchase verification** at `POST /api/verify-purchase` — lookup by email

### Configuration Required

Set these secrets in Replit:
- `PADDLE_API_KEY` — Paddle server-side API key
- `PADDLE_CLIENT_TOKEN` — Paddle client-side token (loaded in browser)
- `PADDLE_PRICE_ID` — Price ID for the Shop Management template
- `PADDLE_WEBHOOK_SECRET` — Webhook signing secret for security
- `PADDLE_ENV` — `sandbox` (default) or `production`
- `TEMPLATE_DOWNLOAD_URL` — Google Sheets URL for the purchased template (set as env var)

### DB Schema

Table: `purchases`
- `id`, `email`, `product_id`, `product_name`, `paddle_order_id`, `download_token`, `token_expires_at`, `completed`, `created_at`

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── shop-templates/     # React storefront
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts
├── pnpm-workspace.yaml     # pnpm workspace
├── tsconfig.base.json      # Shared TS options
├── tsconfig.json           # Root TS project references
└── package.json            # Root package
```
