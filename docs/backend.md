# Backend Services

## Proposed stack

NestJS, Node.js and TypeScript; PostgreSQL with Prisma; Redis and BullMQ; REST API under `/api/v1`; WebSockets for realtime updates.

## Module boundaries

- Auth and identity
- Organizations and memberships
- Users, roles and permissions
- Numbers, calls, recordings and telephony webhooks
- IVR, routing and announcements
- Agents and AI agents
- WhatsApp conversations, messages and templates
- Contacts, leads and CRM
- Campaigns and automation workflows
- Analytics and usage metering
- Plans, subscriptions, payments and invoices
- Integrations, API keys and webhooks
- Notifications, support tickets and audit logs

## API conventions

- JSON request/response bodies and ISO-8601 timestamps in UTC.
- Version prefix: `/api/v1`.
- Consistent error envelope with machine-readable code, message and request ID.
- Pagination using cursor or page/limit consistently.
- Validate input DTOs and reject unknown or unsafe fields.
- Apply authorization and tenant scoping in service methods.
- Use idempotency keys for externally retried mutations.

## Authentication

Use short-lived access tokens and rotating refresh tokens stored securely. Hash passwords with a modern password-hashing algorithm. OTPs must expire, be single-use and rate-limited. Revoke sessions on logout, password reset and suspicious activity. Prefer secure, HttpOnly, SameSite cookies for browser refresh sessions.

## Background jobs

Queue recording processing, transcript generation, analytics aggregation, scheduled campaigns, webhook retries, billing reconciliation and notifications. Define job idempotency, retry policy, timeout and dead-letter behavior.

## WebSocket event candidates

`call.incoming`, `call.answered`, `call.ended`, `call.recording.ready`, `agent.status.changed`, `whatsapp.message.received`, `notification.created`.

Events must contain tenant scope and minimal data; authorization is checked at subscription time and where needed per event.

## Operational requirements

Health/readiness endpoints, graceful shutdown, database migrations, structured logs, metrics, tracing, request correlation IDs and alerting. Do not log secrets, full payment details, message contents or call audio.