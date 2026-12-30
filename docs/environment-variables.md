# Environment Variables

This is a planning template for future services. Exact names must be aligned with the implementation. Never commit real values; commit only an example file with placeholders.

## API service

| Variable | Purpose | Example |
|---|---|---|
| NODE_ENV | Runtime environment | `development` |
| PORT | HTTP port | `3001` |
| API_BASE_URL | Public API origin | `https://api.example.com` |
| WEB_APP_URL | Frontend origin | `https://app.example.com` |
| DATABASE_URL | PostgreSQL connection string | `postgresql://USER:PASSWORD@HOST:5432/DB` |
| REDIS_URL | Redis connection string | `rediss://USER:PASSWORD@HOST:6379` |
| JWT_ACCESS_SECRET | Access-token signing secret | `<generate-secure-random-value>` |
| JWT_REFRESH_SECRET | Refresh-token signing secret | `<generate-another-random-value>` |
| ENCRYPTION_KEY / KMS config | Credential encryption | `<managed-secret-reference>` |
| STORAGE_ENDPOINT | S3-compatible endpoint | `https://storage.example.com` |
| STORAGE_BUCKET | Private bucket name | `my-slogan-assets` |
| STORAGE_ACCESS_KEY_ID | Storage access ID | `<secret>` |
| STORAGE_SECRET_ACCESS_KEY | Storage secret | `<secret>` |

## Provider configuration (only when enabled)

- Telephony: provider account identifiers, API credentials, webhook signing secret and configured callback URLs.
- WhatsApp: Meta app ID, business account ID, phone number ID, access token and app secret/webhook verification token.
- AI: API key, model/deployment selection and approved realtime endpoint configuration.
- Payments: Razorpay key ID, key secret and webhook secret.
- Email/SMS/OTP: provider credentials, sender identity and approved templates.

Keep all provider secrets in a secret manager. Do not prefix secrets with frontend-public environment variable conventions. Only non-sensitive configuration may be exposed to the browser.

## Frontend

| Variable | Purpose |
|---|---|
| NEXT_PUBLIC_API_BASE_URL | Public API base URL |
| NEXT_PUBLIC_APP_NAME | Display name |
| NEXT_PUBLIC_SUPPORT_URL | Support destination |

## Secret handling

Use different values per environment, rotate on suspected exposure, restrict access by service, and never print environment values in logs. This table is illustrative; verify actual code references before configuring deployment.