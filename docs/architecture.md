# System Architecture

## Status and scope

This document describes the proposed architecture for MY SLOGAN. It is a design blueprint, not evidence of deployed services or completed integrations.

## High-level components

1. **Web client** — customer workspace, public marketing pages and platform administration UI.
2. **API service** — authentication, tenant authorization, business rules and provider orchestration.
3. **PostgreSQL** — durable business records, tenant-scoped data and audit events.
4. **Redis + BullMQ** — transient state, rate limits, scheduled work and retryable background jobs.
5. **Realtime gateway** — authenticated WebSocket events for live calls, agent status and inbox updates.
6. **Object storage** — audio files, exports and other uploaded assets, encrypted and access-controlled.
7. **Provider adapters** — telephony, WhatsApp, AI and payment integrations behind internal interfaces.
8. **Observability** — structured logs, metrics, traces, alerts and audit trails.

## Logical request flow

```text
Browser / Mobile client
        |
   HTTPS / WSS
        |
 API Gateway / NestJS
   |       |        |
 Auth   Domain     Realtime
   |    Services   Gateway
   |       |
 PostgreSQL ---- Redis / BullMQ
                  |
          Provider adapters
       /       |       |       \
 Telephony  WhatsApp   AI    Payments
```

External providers call verified webhook endpoints. Webhook handlers validate signatures, persist an event/idempotency key, acknowledge quickly and enqueue processing.

## Multi-tenancy

- Every customer-owned record must be associated with an organization/tenant.
- Derive tenant scope from the authenticated membership; do not trust a client-supplied tenant ID alone.
- Enforce tenant scope in service/repository methods and consider PostgreSQL row-level security as defense in depth.
- Platform-admin access must use separate privileged permissions and generate audit events.
- Test cross-tenant access attempts for every resource family.

## Domain boundaries

Suggested modules: Auth, Organizations, Users, Telephony, Numbers, IVR, Announcements, Calls, Recordings, Agents, CRM, WhatsApp, AI Agents, Automation, Analytics, Billing, Integrations, API Keys, Webhooks, Notifications and Audit.

Provider-specific code belongs in adapters. Domain services should not depend on a single provider's proprietary payload shape.

## Reliability

- Make webhook processing idempotent.
- Use bounded retries with exponential backoff and dead-letter handling.
- Keep provider callbacks fast; do expensive work in queues.
- Define timeouts, circuit breakers and provider health checks.
- Use transactional outbox patterns when database changes must reliably emit jobs/events.
- Reconcile provider call/message status periodically where supported.

## Data lifecycle

Define retention by data type before launch: account data, call metadata, recordings, message content, AI transcripts, audit logs and backups. Provide deletion/export workflows consistent with contractual and legal obligations.

## Architecture decisions to record

Use ADRs (Architecture Decision Records) for decisions such as tenant isolation strategy, telephony provider, recording storage, AI runtime, event delivery semantics and regional data residency.