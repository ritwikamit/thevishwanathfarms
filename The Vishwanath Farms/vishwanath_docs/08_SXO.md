# Search experience optimization (SXO)
Bridge search intent and successful action, not simply rankings. Visitors should see relevant venue imagery, location and next step immediately. Wedding search lands on wedding/venue page; branded contact search lands on direct contact; corporate search lands on corporate page. Show venue comparison using verified attributes and avoid hidden prices presented as false certainty.

## Conversion experience
Mobile top CTA and persistent contact bar; no intrusive popups. Gallery leads to prefilled venue enquiry. Keep essential fields short and reveal optional details progressively; keep entries on validation errors, show field-specific messages, allow date undecided. Send an accessible success status and reference. Offer click-to-call and WhatsApp fallback. Directions accessible without map script. Include useful FAQs and no fake scarcity.

## Measurement
| Event | Trigger | Allowed properties |
|---|---|---|
| venue_view | venue page viewed | venue_slug |
| gallery_filter | filter selected | category |
| enquiry_start | first meaningful form interaction | page, venue_slug |
| enquiry_success | server confirms persistence | venue_slug, event_type |
| enquiry_error | submission fails | error_category |
| contact_click | call/WhatsApp clicked | channel, page |
| directions_click | map link clicked | page |
Never send names, phone, emails, messages or event dates to analytics. Avoid counting WhatsApp clicks as confirmed leads. Sales tracks qualified status and booking offline. Review traffic-to-lead by device and landing page; monitor completion, errors and site visits. Consent-aware analytics with documented retention.

## Experiments
Test hero CTA “Enquire for your date” vs “Plan your celebration”; compare venue cards with approved fact strips vs photo-only; compare shorter form vs expanded form. Primary metric qualified enquiries per eligible session; guardrails form errors, bounce/engagement and lead quality. Run one change at a time with predeclared duration/sample, account for seasonality, no result claim without data. Test on real mobile networks, keyboard and screen reader. Use feedback from planners and sales to refine navigation.
