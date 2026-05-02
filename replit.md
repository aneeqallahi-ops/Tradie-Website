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

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

- **artifacts/tradeledger-site** — Tradie marketing website (React + Vite, served at "/"). Brand: Tradie (a GBS Accountants product). Brand mark lives at `src/components/brand/TradieLogo.tsx` (also exported as the favicon SVG at `public/favicon.svg`). Co-brand mark for GBS Accountants lives at `src/components/brand/GBSLockup.tsx`. House style: DM Sans body, Forum display, gold (#CDAB30) accents on navy (#001232), italic Forum on key hero words, no em-dashes anywhere in copy (use commas, periods, or mid-dot · for separators).
- **artifacts/api-server** — Express 5 API.
- **artifacts/mockup-sandbox** — Vite preview server for canvas/component mockups.
