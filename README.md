# MY SLOGAN

**Cloud Communication & AI Automation SaaS Platform**

## Current starter implementation

This repository now contains a first engineering scaffold:
- Next.js / React / TypeScript dashboard with responsive navigation, sample analytics, search and recent calls.
- NestJS REST API with health and sample calls endpoints.
- Prisma PostgreSQL schema for organizations, users, memberships and calls.
- Docker Compose services for PostgreSQL and Redis.
- Product and engineering documentation under `docs/`.

**Important status:** dashboard analytics and the starter call list are demo/sample data. The API call endpoint is in-memory sample data. Authentication, authorization, tenant isolation enforcement, database repositories/migrations, live telephony, WhatsApp, AI voice and payments are not yet implemented. Do not use this starter with real customer data or real customer communications until security, compliance and provider integrations are implemented and reviewed.

## Requirements
- Node.js 20.11+
- pnpm 10+
- Docker Desktop / Docker Engine for local database and Redis

## Run locally

```bash
pnpm install
docker compose up -d
pnpm dev
```

- Web: http://localhost:3000
- API health: http://localhost:4000/api/v1/health
- Sample calls: http://localhost:4000/api/v1/calls

Copy `.env.example` to `.env` for local use. Values in the example are development-only. Never commit real credentials.

## Build

```bash
pnpm --filter @myslogan/web build
pnpm --filter @myslogan/api build
```

## Layout

```text
apps/web/        Next.js frontend
apps/api/        NestJS API
apps/api/prisma/ PostgreSQL schema
docs/            Architecture, security and integration plans
```

## Next milestones
1. Prisma client, migrations and tenant-scoped database repositories.
2. Authentication, refresh sessions, organizations and RBAC.
3. Replace sample dashboard data with authenticated tenant-scoped API queries.
4. Provider sandbox adapters and webhook verification.
5. Automated tests, observability, deployment and compliance review.

See [docs/roadmap.md](docs/roadmap.md).
