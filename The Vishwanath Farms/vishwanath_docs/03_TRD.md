# Technical requirements document
## Architecture (proposed)
Next.js App Router + TypeScript + Tailwind CSS; server-rendered/static content with revalidation. Use supported pinned versions, lockfile, Node LTS compatible with selected framework. Deploy frontend on Vercel or equivalent; managed PostgreSQL for enquiry records; headless WordPress REST API for marketing content if staff needs WordPress, otherwise a managed CMS. No direct browser access to CMS database.

```mermaid
flowchart LR
 U[Visitor] --> N[Next.js frontend/server]
 N --> C[CMS read API]
 C --> M[Media CDN]
 N --> E[Enquiry route]
 E --> D[(Private lead database)]
 D --> Q[Notification outbox]
 Q --> S[Sales dashboard/CRM]
 N --> A[Consent-aware analytics]
 C --> R[Signed revalidation webhook]
 R --> N
```

## Implementation map
app/(marketing)/..., app/api/enquiries/route.ts, app/api/revalidate/route.ts, app/sitemap.ts, app/robots.ts, components/{navigation,venue-card,gallery,enquiry-form}, lib/{cms,validation,db,analytics}, tests/{unit,e2e}. Central brand settings supply NAP and contact URLs. Public CMS content: Venue(slug,title,summary,body,areas,approvedSpecs,media,SEO), EventType, GalleryAsset(alt,caption,rights,venue), FAQ, SiteSettings, Story. Store source and verification date on specs; omit unapproved fields. CMS role editor vs administrator; authenticated previews noindex.

## Enquiry API
POST /api/enquiries accepts name, phone, email?, eventType, eventDate? or dateUndecided, guestCount?, venueSlug?, roomRequirement?, days?, message?, privacyAccepted, marketingOptIn?, source?. Validate server-side via schema; normalize Indian numbers to E.164, accept valid international numbers, date in Asia/Kolkata not past, positive integers, message <= 2000 chars. Return 201 {reference,status:'received'} only after transactional save of lead and outbox. 400 field errors, 429 rate limit, 503 retry-safe error. Client idempotency key unique; duplicate returns existing reference. No PII in response/logs. Notification retries with backoff and failure alert; staff can recover records even if email fails.

Database: leads(id UUID, created_at UTC, normalized_phone, name, email, event_type, event_date nullable, guest_count, venue_slug, room_requirement, days, message, consent_version, marketing_opt_in, source, status, idempotency_key unique); outbox(id,lead_id,attempts,next_attempt_at,status). Restrict DB to server role; encrypted transport and backups; retention/deletion agreed with owner. No public lead list.

## Integrations and safeguards
Phone tel:+919955997964; WhatsApp https://wa.me/919955997964 with encoded generic text (no form PII); maps https://www.google.com/maps?ftid=0x39f2a160bce1ade5:0x54532776d4d90ce3 (verify pin). Social links from research. Use local gallery with permissions rather than scraping or mandatory embeds. Server secrets DATABASE_URL, CMS_URL, CMS_TOKEN if necessary, REVALIDATE_SECRET, MAIL_API_KEY, LEADS_TO, SITE_URL; only intentionally public analytics ID in NEXT_PUBLIC_. Rate limiting shared store, bot honeypot/optional accessible challenge, origin checks, output escaping, CSP, HTTPS, restricted CMS permissions, dependency scanning. Never commit secrets.

## Performance and reliability
Targets p75 LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 on mobile; responsive AVIF/WebP with dimensions, prioritized hero still, deferred video and embeds, local/subset fonts, no heavy animation library unless justified. Staging noindex and protected. CI lint/typecheck/test/build, preview deploy and owner approval. Monitor errors, uptime, submission failures and outbox age; daily backups and test restore. Proposed RPO 24h/RTO 4h subject to provider. Rollback to last deployment; use backward-compatible migrations. Confirm DNS configuration with the owner.
