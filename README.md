# MY SLOGAN

**Cloud Communication & AI Automation SaaS Platform**

MY SLOGAN is a planned multi-tenant SaaS platform for businesses that need cloud telephony, IVR, team-based call handling, WhatsApp Business messaging, CRM workflows, AI voice agents and operational analytics.

> **Project status:** Documentation and product blueprint. This repository currently contains the project documentation; it does not yet contain a production application implementation. Features described as planned or proposed must not be represented as live integrations.

## Product vision

Bring customer conversations across phone and WhatsApp into one secure workspace, with configurable routing, human-agent workflows and optional AI assistance.

### Planned capabilities

- Cloud inbound and outbound calling through an approved telephony provider.
- IVR menus, business hours, holidays, call routing and announcements.
- Call logs, recordings (where lawful and consented), live-call status and agent activity.
- Team, roles, contacts, leads and basic CRM.
- WhatsApp Business Platform integration through Meta's official APIs.
- AI voice agents with human handoff, summaries and CRM actions.
- Campaigns, workflow automation and analytics.
- Customer workspace, subscription billing and a platform administration console.
- Public REST API, webhooks and API-key management.

## Proposed technology

| Layer | Proposed choice |
|---|---|
| Web application | Next.js, React, TypeScript, Tailwind CSS, Lucide |
| API | NestJS, Node.js, TypeScript, REST |
| Realtime | WebSockets / Socket.IO |
| Data | PostgreSQL, Prisma |
| Jobs and cache | Redis, BullMQ |
| Authentication | Short-lived access tokens, refresh-token rotation, OTP where appropriate, RBAC |
| Files | S3-compatible object storage |
| Payments | Razorpay (subject to merchant onboarding and current API review) |
| WhatsApp | Official Meta WhatsApp Business Platform |
| Telephony | Evaluate licensed Indian CPaaS providers such as Exotel or Knowlarity |
| Deployment | Vercel for web; managed Node hosting and managed PostgreSQL for API/data |

The stack is a proposal, not a claim that these services are already connected.

## Documentation

- [Architecture](docs/architecture.md)
- [Frontend](docs/frontend.md)
- [Backend](docs/backend.md)
- [API reference](docs/api-reference.md)
- [Database design](docs/database.md)
- [Telephony](docs/telephony.md)
- [AI integrations](docs/ai-integration.md)
- [WhatsApp](docs/whatsapp.md)
- [Deployment](docs/deployment.md)
- [Security](docs/security.md)
- [Testing](docs/testing.md)
- [Environment variables](docs/environment-variables.md)
- [Roadmap](docs/roadmap.md)

## Suggested repository layout

```text
my-slogan/
├── README.md
└── docs/
    ├── architecture.md
    ├── frontend.md
    ├── backend.md
    ├── api-reference.md
    ├── database.md
    ├── telephony.md
    ├── ai-integration.md
    ├── whatsapp.md
    ├── deployment.md
    ├── security.md
    ├── testing.md
    ├── environment-variables.md
    └── roadmap.md
```

## Local development

There is no runnable application in this documentation-only commit yet. When implementation begins, add the actual package scripts, lockfiles, Docker Compose configuration and verified setup instructions here. Do not copy secrets into source control.

## Compliance and responsible use

Before enabling production calling, messaging, recording or AI processing, complete provider onboarding and legal review for the target markets. In India, assess applicable TRAI/DoT requirements, telecom provider terms, DLT requirements where relevant, consent and preference rules, privacy obligations, data retention and recording disclosures. Use Meta-approved WhatsApp templates and policies. Never use the platform for unsolicited or deceptive outreach.

## Contributing

1. Discuss substantial product or architecture changes in an issue.
2. Keep tenant isolation and auditability in scope for every feature.
3. Add tests and update the relevant documentation with implementation changes.
4. Never commit credentials, customer data or production recordings.

## License

No license has been selected yet. Until a LICENSE file is added, all rights are reserved by the repository owner by default.