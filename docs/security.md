# Security and Privacy

## Security baseline

- Enforce TLS for all external traffic.
- Use secure password hashing, short-lived access tokens and refresh-token rotation.
- Use HttpOnly, Secure and appropriate SameSite cookies for browser sessions.
- Enforce RBAC and tenant isolation on every API and realtime subscription.
- Apply rate limits to authentication, OTP, outbound calls, messaging and public APIs.
- Validate inputs, encode output and protect against injection, CSRF, SSRF and unsafe uploads.
- Keep provider credentials in a secret manager or encrypted database fields.
- Hash API keys at rest; show a key only once and support scopes, expiry and revocation.
- Verify webhook signatures and reject replayed/duplicate events.
- Use private object storage and short-lived signed download links.

## Privacy by design

Collect only necessary personal data. Define purposes, lawful basis/consent, retention, deletion and access processes. Restrict access to recordings, transcripts, contact records and message content. Maintain access and administrative audit trails.

## India-specific review

Before launch, obtain qualified advice on applicable Indian data protection and telecom requirements, including the Digital Personal Data Protection framework and rules in force at launch, TRAI/DoT requirements, provider terms, DLT requirements where applicable and recording/consent obligations. This document is not legal advice.

## Incident response

Maintain an incident owner, severity matrix, credential revocation steps, provider escalation contacts, evidence preservation procedure, customer notification process and post-incident review.

## Security testing

Run dependency and container scans, secret scanning, SAST, DAST, authorization tests and periodic penetration testing. Test tenant-boundary failures and webhook spoofing explicitly.

## Prohibited practices

Never commit secrets, real customer records, call recordings, access tokens, private keys or production database dumps. Do not use customer data to train or improve models unless the appropriate legal basis, disclosures and permissions are established.