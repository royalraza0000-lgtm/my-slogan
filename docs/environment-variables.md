# Environment Variables

This reference describes variables currently used by the repository and planned variables for integrations. Never commit real values; commit only placeholders.

## API service

| Variable | Purpose | Example |
|---|---|---|
| API_PORT | Local API listening port (takes precedence over PORT) | `4000` |
| PORT | Hosting-platform listening port fallback | `4000` |
| WEB_APP_URL | Comma-separated browser origins allowed by API CORS | `http://localhost:3000` |
| DATABASE_URL | PostgreSQL connection string (schema is defined; API DB integration is not yet wired) | `postgresql://USER:PASSWORD@HOST:5432/DB` |
| REDIS_URL | Redis connection string (queue integration is not yet wired) | `redis://localhost:6379` |

The API currently defaults to allowing only `http://localhost:3000` when `WEB_APP_URL` is unset. For deployments, set it to the exact frontend origin(s), separated by commas. Origins are normalized and invalid URL values stop the API from starting. Requests without an Origin header are allowed for server-to-server clients; this is not authentication.

## Frontend

| Variable | Purpose |
|---|---|
| NEXT_PUBLIC_API_URL | API base URL currently used by the dashboard |
| NEXT_PUBLIC_API_BASE_URL | Planned naming convention; not currently read by the dashboard |

Only non-sensitive configuration may use the `NEXT_PUBLIC_` prefix. Never expose credentials, tokens or private keys to browser code.

## Planned authentication and storage variables

These are not implemented or consumed by the current API yet:

- JWT_ACCESS_SECRET and JWT_REFRESH_SECRET
- ENCRYPTION_KEY / KMS configuration
- STORAGE_ENDPOINT, STORAGE_BUCKET, STORAGE_ACCESS_KEY_ID and STORAGE_SECRET_ACCESS_KEY

Use separate high-entropy values per environment and a secret manager in hosted environments.

## Provider configuration (only when enabled)

- Telephony: provider account identifiers, API credentials, webhook signing secret and callback URLs.
- WhatsApp: Meta app ID, business account ID, phone number ID, access token and webhook verification configuration.
- AI: API key, model/deployment selection and approved realtime endpoint configuration.
- Payments: payment-provider key ID, key secret and webhook secret.
- Email/SMS/OTP: provider credentials, sender identity and approved templates.

Keep provider secrets in a secret manager. Rotate credentials after suspected exposure, restrict access by service and never print environment values in logs. This document does not imply that the integrations are implemented.
