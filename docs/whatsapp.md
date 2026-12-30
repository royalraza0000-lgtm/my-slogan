# WhatsApp Business Platform

## Integration approach

Use the official Meta WhatsApp Business Platform / Cloud API. Do not automate personal WhatsApp accounts or use unofficial libraries for production messaging.

## Planned functionality

- Business account and phone-number connection flow.
- Inbound message webhooks and conversation inbox.
- Outbound session messages and approved templates.
- Template status and delivery/read/failure updates.
- Contact mapping, agent assignment and CRM activity.
- Opt-in/opt-out records and messaging audit trail.

## Onboarding requirements

Business verification, WhatsApp Business Account, phone number registration, required permissions and Meta app configuration may be needed. The exact prerequisites depend on the account and current Meta policies.

## Webhook processing

Validate webhook verification challenge during setup and validate authenticity for incoming events. Persist provider message IDs and deduplicate deliveries. Acknowledge quickly, then process asynchronously. Handle message status callbacks and retry safely.

## Messaging policy

Respect WhatsApp's current business messaging policies, template approval rules, customer service windows, opt-in requirements and opt-out requests. Do not send unsolicited messages. Make template category and approval state visible in the dashboard.

## Security

Keep access tokens server-side in encrypted storage. Scope tokens to the minimum permissions. Rotate/revoke credentials when disconnected. Never expose tokens in frontend code, logs or support screenshots.

## Testing

Use Meta's test resources where available, then verify production onboarding, templates, inbound events, outbound delivery, status updates, rate limits, opt-out handling and failure recovery.