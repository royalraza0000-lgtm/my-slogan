# Frontend Application

## Proposed stack

- Next.js with React and TypeScript.
- Tailwind CSS for design tokens and responsive styling.
- Lucide icons.
- A typed API client and schema validation for network boundaries.

## Experience principles

- Original MY SLOGAN identity; do not copy another provider's proprietary UI, logos or assets.
- Responsive layouts, accessible contrast, keyboard navigation and clear loading/error/empty states.
- Separate public marketing pages, authenticated customer workspace and privileged admin console.
- Show provider connection state and distinguish demo/sample data from live data.

## Planned route groups

### Public
`/`, `/about`, `/products/cloud-calling`, `/products/ivr`, `/products/whatsapp`, `/products/ai-voice`, `/products/ai-chatbot`, `/products/crm`, `/products/call-center`, `/pricing`, `/solutions`, `/blog`, `/contact`, `/book-demo`, `/faq`, `/help`, `/privacy`, `/terms`.

### Authentication and onboarding
`/signup`, `/login`, `/verify-otp`, `/forgot-password`, `/reset-password`, `/onboarding`, `/onboarding/business`.

### Customer workspace
`/dashboard`, `/dashboard/calls`, `/dashboard/live-calls`, `/dashboard/recordings`, `/dashboard/numbers`, `/dashboard/ivr`, `/dashboard/announcements`, `/dashboard/voice-library`, `/dashboard/routing`, `/dashboard/team`, `/dashboard/agents`, `/dashboard/ai-agents`, `/dashboard/whatsapp`, `/dashboard/whatsapp/templates`, `/dashboard/contacts`, `/dashboard/leads`, `/dashboard/campaigns`, `/dashboard/automation`, `/dashboard/analytics`, `/dashboard/billing`, `/dashboard/subscription`, `/dashboard/integrations`, `/dashboard/api-keys`, `/dashboard/notifications`, `/dashboard/settings`.

### Platform administration
`/admin`, `/admin/organizations`, `/admin/users`, `/admin/plans`, `/admin/subscriptions`, `/admin/payments`, `/admin/telephony`, `/admin/numbers`, `/admin/usage`, `/admin/announcements`, `/admin/integrations`, `/admin/tickets`, `/admin/audit-logs`, `/admin/settings`.

## UI modules

Build reusable components for navigation, tables, filters, date ranges, charts, forms, confirmation dialogs, audio playback, call status, IVR flow editing and provider connection states.

## Data and state

- Keep server data in a query/cache layer with invalidation after mutations.
- Keep transient UI state local where possible.
- Validate forms on client and server; server validation is authoritative.
- Use typed API response models generated from or checked against the API contract.
- Never put provider secrets or privileged tokens in browser code.

## Realtime UX

Authenticate WebSocket connections and authorize each subscription by tenant and role. Handle reconnects and stale state. Treat socket events as updates, not as the only source of truth; refetch canonical state when needed.

## Accessibility and quality

Target WCAG 2.2 AA where practical. Test keyboard-only workflows, screen-reader labels, reduced motion, mobile breakpoints and error recovery.