# MY SLOGAN — Folder Structure

This document defines the canonical monorepo layout. Keep the existing Next.js App Router and NestJS application boundaries. Move code incrementally, updating imports and tests in the same change; do not create empty placeholder folders or move everything in one risky commit.

## Target layout

```text
my-slogan/
├── apps/
│   ├── web/                         # Next.js customer/admin dashboard
│   │   └── src/
│   │       ├── app/                 # App Router: route entry points, layouts, loading/error
│   │       │   ├── (auth)/           # Sign in, OTP, password reset
│   │       │   ├── (dashboard)/      # Authenticated workspace routes
│   │       │   └── (admin)/          # Platform superadmin routes
│   │       ├── components/
│   │       │   ├── ui/               # Reusable buttons, inputs, dialogs, tables
│   │       │   └── layout/           # Sidebar, topbar, navigation, shell
│   │       ├── features/
│   │       │   ├── auth/
│   │       │   ├── dashboard/
│   │       │   ├── calls/
│   │       │   ├── contacts/
│   │       │   ├── whatsapp/
│   │       │   ├── ai-agents/
│   │       │   ├── ivr/
│   │       │   ├── campaigns/
│   │       │   ├── team/
│   │       │   ├── integrations/
│   │       │   ├── billing/
│   │       │   └── admin/
│   │       ├── hooks/
│   │       ├── lib/                 # API client, auth helpers, shared utilities
│   │       ├── providers/
│   │       └── types/
│   └── api/                         # NestJS backend
│       ├── prisma/
│       │   ├── schema.prisma
│       │   └── migrations/
│       └── src/
│           ├── main.ts
│           ├── app.module.ts
│           ├── common/              # Guards, decorators, filters, pipes, interceptors
│           ├── config/              # Validated environment configuration
│           ├── database/            # Prisma service/module and DB utilities
│           ├── modules/
│           │   ├── auth/
│           │   ├── organizations/
│           │   ├── users/
│           │   ├── calls/
│           │   ├── contacts/
│           │   ├── whatsapp/
│           │   ├── ai-agents/
│           │   ├── ivr/
│           │   ├── campaigns/
│           │   ├── team/
│           │   ├── integrations/
│           │   ├── billing/
│           │   └── admin/
│           └── health/
├── packages/                         # Add only when code is genuinely shared
│   ├── contracts/                    # Shared API schemas/types
│   └── config/                       # Shared lint/TypeScript config, if needed
├── docs/
├── .github/workflows/
├── docker-compose.yml
├── pnpm-workspace.yaml
└── package.json
```

## Rules

1. `app/` contains routing and route-level composition, not large feature implementations.
2. Each frontend feature owns its components, hooks, API functions, and feature types.
3. Each backend module owns its controller, service, DTOs, and module registration.
4. Cross-cutting backend code belongs in `common/`; environment parsing belongs in `config/`.
5. Database schema and migrations stay under `apps/api/prisma/`.
6. Shared packages are introduced only when both apps need the same stable contract.
7. Never put secrets in source control. Keep only placeholders in `.env.example`.
8. Preserve current routes and UI while moving code; make one tested feature/module move per change.

## Current audit status

- Existing: pnpm workspace with `apps/web`, `apps/api`, root config, `docs/`, and GitHub Actions.
- Existing: NestJS Calls module and health controller.
- Existing: Prisma schema, PostgreSQL initial migration, PrismaService, and global PrismaModule are now present on the feature branch. Database connectivity and migration application still require a configured PostgreSQL instance.
- Partially refactored: the dashboard implementation lives in `apps/web/src/features/dashboard/dashboard-page.tsx`; the remaining dashboard UI, calls UI, navigation, reusable components, hooks, providers, API client, and types still need feature-level separation.
- Needs refactor: backend has the Calls module, health controller, and database foundation; authentication, organizations, users, contacts, and other target modules are not implemented yet.
- Not done by this document: creating production features, database migrations, authentication, or provider integrations.
