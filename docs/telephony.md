# Telephony Integration

## Goal

Support inbound/outbound business calling, number provisioning, IVR, routing, call status, recordings and agent handoff through an approved telephony/CPaaS provider.

## Provider selection

Evaluate providers such as Exotel and Knowlarity, plus other providers authorized for the required Indian use case. Compare:
- Regulatory and licensing posture for the exact service.
- Number types, geographic coverage and provisioning requirements.
- Inbound/outbound support and permitted calling use cases.
- IVR, queues, transfer, conferencing and recording capabilities.
- Webhook reliability, signature verification and idempotency.
- Data location, retention, security, SLA, support and pricing.
- Sandbox quality and ability to export usage records.

Do not assume a provider feature, price or regulatory permission without current written confirmation.

## Adapter interface

Define provider-neutral operations such as provision/release number, start outbound call, answer/bridge/transfer/hang up, fetch call status and retrieve recording metadata. Map provider payloads into an internal canonical call model.

## Call lifecycle

1. Receive provider webhook.
2. Verify authenticity and timestamp/replay constraints.
3. Persist the event with a unique provider event ID.
4. Acknowledge promptly and enqueue processing.
5. Update canonical call state idempotently.
6. Emit tenant-authorized realtime events.
7. When recording is ready, store metadata and private object key.

## IVR and routing

Represent IVR as a validated versioned graph: greeting, menu, digit choices, timeout, retry, business-hours branch, queue, transfer and fallback. Validate graph reachability and prevent loops before publishing.

## Recording and announcements

Recording must be enabled only where lawful, disclosed and supported by provider terms. Define access controls, retention, deletion and audit logs. Upload announcements through malware/type/size checks and normalize audio safely.

## India compliance checklist

Obtain qualified legal/provider guidance on applicable TRAI/DoT rules, telecom licensing and provider authorization, DLT obligations where applicable, customer preference/consent rules, calling category restrictions, caller identity requirements and recording disclosures. Do not enable bulk or promotional calling until the exact use case is approved.