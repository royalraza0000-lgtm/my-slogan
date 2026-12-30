# API Reference (Proposed)

**Base path:** `/api/v1`

These routes are a proposed contract. They are not implemented or guaranteed to match a live service yet. Exact schemas, pagination and provider-specific parameters must be finalized during implementation.

## Authentication
| Method | Route | Purpose |
|---|---|---|
| POST | `/auth/register` | Create account |
| POST | `/auth/login` | Authenticate |
| POST | `/auth/logout` | Revoke session |
| POST | `/auth/send-otp` | Send verification code |
| POST | `/auth/verify-otp` | Verify code |
| POST | `/auth/forgot-password` | Start password reset |
| POST | `/auth/reset-password` | Complete password reset |
| POST | `/auth/refresh` | Rotate refresh session |
| GET | `/auth/me` | Current identity and memberships |

## Organizations and users
- `GET/POST /organizations`
- `GET/PATCH /organizations/:id`
- `GET /users`
- `POST /users/invite`
- `PATCH /users/:id/role`
- `DELETE /users/:id`

## Calling and numbers
- `GET /calls`, `GET /calls/live`, `GET /calls/:id`
- `POST /calls/outbound`
- `POST /calls/:id/hangup`
- `GET /calls/:id/recording`
- `GET/POST /numbers`

## IVR and announcements
- `GET/POST /ivr`
- `PATCH /ivr/:id`
- `POST /ivr/:id/publish`
- `GET/POST /announcements`
- `POST /announcements/upload`
- `PATCH /announcements/:id`
- `POST /announcements/:id/activate`

## AI, WhatsApp and CRM
- `GET/POST /ai-agents`, `PATCH /ai-agents/:id`, `POST /ai-agents/:id/test`
- `GET /whatsapp/conversations`
- `POST /whatsapp/messages`
- `GET/POST /whatsapp/templates`
- `GET/POST /contacts`
- `GET/POST /leads`
- `PATCH /leads/:id`

## Automation, billing and analytics
- `GET/POST /campaigns`
- `GET/POST /automation/workflows`
- `GET /plans`
- `GET /billing/subscription`
- `POST /billing/checkout`
- `POST /billing/webhooks/razorpay`
- `GET /billing/invoices`
- `GET /analytics/calls`
- `GET /analytics/agents`

## Integrations and API keys
- `GET /integrations`
- `POST /integrations/:provider/connect`
- `GET/POST /api-keys`
- `DELETE /api-keys/:id`

## Provider webhooks
- `POST /webhooks/telephony/incoming`
- `POST /webhooks/telephony/status`
- `POST /webhooks/telephony/recording`
- `POST /webhooks/whatsapp/messages`
- `POST /webhooks/whatsapp/status`
- `POST /webhooks/ai/events`

## Contract requirements

Every tenant-owned endpoint must enforce tenant membership and role permissions. Validate provider signatures, deduplicate webhook events, and avoid exposing provider credentials. Document request/response schemas and error codes in OpenAPI before shipping a public API.