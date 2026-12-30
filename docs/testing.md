# Testing Strategy

## Test layers

1. **Unit tests:** validation, domain services, permission checks, routing decisions and provider payload mapping.
2. **Integration tests:** PostgreSQL repositories, Redis jobs, transactional behavior and webhook idempotency.
3. **Contract tests:** provider adapters and OpenAPI request/response schemas.
4. **End-to-end tests:** signup, onboarding, call configuration, CRM workflow and admin flows.
5. **Security tests:** tenant isolation, RBAC, rate limiting, token revocation, webhook signatures and upload validation.
6. **Operational tests:** backup restore, queue retry, provider outage and deployment rollback.

## Critical scenarios

- User from tenant A cannot read or mutate tenant B data.
- Duplicate provider webhook does not duplicate call/message state.
- Out-of-order call status events do not regress final state incorrectly.
- Failed jobs retry safely and eventually enter a dead-letter queue.
- Revoked API keys and sessions stop working immediately or within documented limits.
- Recordings require authorized access and expire according to retention policy.
- WhatsApp opt-out blocks further non-essential outbound messaging.
- AI tool calls cannot exceed the caller's and tenant's permissions.
- Human transfer and fallback work when AI or provider services fail.

## Test data

Use synthetic phone numbers, fake contacts and provider sandboxes. Never use real customer audio or personal data in ordinary development fixtures.

## Release gate

Do not release a feature until tests pass, migration/rollback is reviewed, monitoring exists, documentation is updated and privacy/compliance requirements are signed off.