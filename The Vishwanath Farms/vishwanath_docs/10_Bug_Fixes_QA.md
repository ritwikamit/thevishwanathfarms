# Bug prevention, QA and remediation register
No codebase supplied; entries are anticipated risks and verification tasks, not observed defects or completed fixes. Status all: Open / not tested. P0 blocks launch; P1 fix before launch where feasible.

| ID | Priority | Risk | Proposed fix | Acceptance test |
|---|---|---|---|---|
| Q01 | P0 | Mobile horizontal overflow | Fluid grid, min-width:0, responsive media | 320/390/768/1440 widths, no overflow |
| Q02 | P0 | Nav/CTA overlap | Safe-area padding, z-index tokens, keyboard handling | Menu and sticky bar never obscure focus or form |
| Q03 | P0 | Wrong contact destination | Central settings, normalized links | Call, WhatsApp and map open correct destination on mobile and desktop |
| Q04 | P0 | Invalid date/phone accepted | Shared schema + server validation | Past date rejected in IST; valid international numbers accepted |
| Q05 | P0 | Duplicate or lost lead | Idempotency and transactional outbox | Double-click yields one lead; email outage retains lead |
| Q06 | P0 | False success | Confirm only after database commit | Simulated DB outage displays failure and retains input |
| Q07 | P0 | Spam/PII leakage | Rate limit, bot controls, redacted logs | Abuse test 429; analytics payload contains no PII |
| Q08 | P0 | Broken CMS data | Schema validation, fallback, alerts | Missing photo and unpublished venue handled without crash |
| Q09 | P1 | Slow hero/layout shift | Responsive images, dimensions, deferred video | Lab and field targets checked on mobile |
| Q10 | P0 | Keyboard trap/lightbox | Accessible dialog, Escape, restore focus | Keyboard-only and screen reader paths pass |
| Q11 | P0 | Incorrect indexation | Staging auth/noindex, prod canonicals | Production indexable; preview/thank-you noindex |
| Q12 | P0 | Redirect or domain regression | URL inventory, one-hop 301, rollback | Old URLs map correctly; mail DNS intact |
| Q13 | P1 | Gallery filters wrong | Valid category mapping and empty state | Each filter shows correct photos, reset works |
| Q14 | P0 | Stale contact/venue facts | Approval workflow and revalidation | CMS update reflected after webhook; unapproved data omitted |
| Q15 | P0 | Unlicensed photo or fake review | Rights register and editorial approval | Every published asset and testimonial documented |
| Q16 | P1 | Motion/contrast problems | Reduced-motion and color checks | AA contrast and focus visible; no forced motion |
| Q17 | P0 | Email injection/XSS | Escape outputs, safe email templates | Malicious inputs treated as text; no script executes |
| Q18 | P0 | Notification failure unnoticed | Retry + monitoring | Inject mail failure; staff alerted and record recoverable |

## Test matrix and release checklist
Unit: validation, date rules, phone normalization, URL builders, metadata. Integration: CMS webhook signature, DB save/outbox, rate limit, duplicate handling. E2E Playwright: discovery→venue→enquiry→reference; navigation, filter, gallery, errors, contact links. Manual: Chrome/Firefox/Edge/Safari, Android/iOS, slow network, keyboard, screen reader, 200% zoom and reduced motion. Automated axe, Lighthouse and crawler; manual accessibility review remains required. Verify owner receives real test lead and can delete it. Verify no console errors, no exposed secrets, signed-off copy, legal pages and rollback. Record actual outcomes and evidence in issue tracker; do not mark pass until tested.

## Triage procedure
Record environment, build, reproduction steps, expected/actual, severity, screenshot/log without PII, owner, fix PR and regression test. P0 rollback or disable affected flow; P1 schedule urgent fix; P2 backlog. Post-launch monitor failed submissions, stale outbox, broken links and index coverage. Assign sales and engineering contacts before launch.
