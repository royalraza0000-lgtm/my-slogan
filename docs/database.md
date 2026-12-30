# Database Design

## Principles

Use PostgreSQL as the durable source of truth and Prisma as the proposed ORM. All tenant-owned entities must have an organization identifier. Use UUID primary keys, UTC timestamps and explicit foreign keys. Apply indexes based on measured query patterns.

## Core entities (conceptual)

| Entity | Important fields / relationships |
|---|---|
| User | id, email/phone, password hash, status |
| Organization | id, name, slug, status, timezone |
| Membership | organization_id, user_id, role, status |
| Role / Permission | role definitions and permission grants |
| PhoneNumber | organization_id, provider, number, capabilities, status |
| Call | organization_id, provider_call_id, direction, status, from/to, timestamps |
| Recording | call_id, storage key, duration, retention metadata |
| IVRFlow | organization_id, name, version, graph/config, published state |
| Announcement | organization_id, asset key, type, schedule |
| Agent | organization_id, user/membership, availability |
| Contact / Lead | organization_id, contact fields, lifecycle/status |
| Conversation / Message | organization_id, channel, provider IDs, delivery state |
| AIAgent | organization_id, config version, enabled state |
| Campaign / Workflow | organization_id, audience/rules, schedule, status |
| Plan / Subscription | plan, organization, billing period, status |
| Payment / Invoice | provider references, amount, currency, status |
| IntegrationCredential | organization_id, provider, encrypted secret reference |
| ApiKey | organization_id, hashed key, scopes, expiry, last_used_at |
| WebhookEvent | provider, event ID, signature result, processing status |
| AuditLog | actor, organization, action, target, timestamp, metadata |

## Tenant isolation

- Require `organization_id` on tenant-owned rows.
- Add composite unique constraints where IDs must be unique per organization.
- Include tenant ID in indexes for common filtered queries.
- Use authorization-scoped repository methods; avoid unscoped lookups by object ID.
- Evaluate PostgreSQL row-level security and test policies with non-owner DB roles.

## Data integrity

Use foreign keys, check constraints and transactions for related state changes. Store provider IDs with uniqueness constraints scoped to provider/account. Webhook event IDs should be deduplicated. Monetary values should use integer minor units or fixed-precision decimal, never floating-point.

## Sensitive data

Encrypt provider credentials and sensitive configuration using a managed KMS/envelope-encryption approach. Store audio in private object storage and serve short-lived signed URLs only after authorization. Do not store CVV or raw card data.

## Retention and migrations

Define retention/deletion rules for recordings, transcripts, message content and audit data. Use versioned migrations, backups and restore drills. Never edit production schema manually without a migration.