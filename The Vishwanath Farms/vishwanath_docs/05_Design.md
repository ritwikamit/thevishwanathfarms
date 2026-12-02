# UI/UX design specification
## Creative direction
Quiet luxury, botanical elegance and editorial photography; avoid generic hotel templates, heavy gold gradients and excessive motion. Proposed palette (not extracted brand colors): forest #18382D, ivory #FAF7EF, ink #202923, muted sage #DCE4D9, brass #A88147 (decorative, not small text on white). Use Cormorant Garamond or similar serif for headings, Manrope or equivalent sans for body. Confirm logo and licensed fonts. Use forest buttons with ivory text; test contrast for every state.

## Layout system
Desktop 1440 reference, max content 1240, 12 columns, 24px gutters; tablet 8 columns; mobile 4 columns, 20px margin. Spacing 4/8/12/16/24/32/48/64/96. H1 clamp(42px, 6vw, 84px), H2 32–56px, body 16–18px, line height 1.6. Touch targets at least 44px; visible focus. Rounded corners restrained (4–12px), imagery editorial and generous.

## Home wireframe
```
[Logo]   Venues  Weddings  Events  Gallery  About  [Enquire]
[ Full-bleed actual venue photograph / dark readable overlay ]
[ Eyebrow / headline / two CTAs ]
[ Brief introduction and approved fact strip ]
[ Milestone image + text ] [ Island image + text ]
[ Oasis landscape feature ]
[ Weddings / corporate event cards ]
[ Gallery mosaic ]
[ Visit / enquiry CTA + location ]
[ Footer: NAP, links, socials, privacy ]
```
Mobile: stacked cards, compact header, sticky bottom call/WhatsApp/enquire bar with safe-area padding; must not obscure content or keyboard focus. Desktop nav transitions from transparent over hero to solid only if contrast passes.

## Page templates and states
Venue detail: hero, summary, approved fact strip, gallery, layout/amenities (only verified), related event types, FAQs and CTA. Events: imagery + planning prompts + suggested venue cards. Gallery: filter chips, responsive masonry or grid, dialog with next/prev, Escape and focus restore. Contact: form and address, lazy map or click-to-load map, fallback directions link. All controls have loading, empty, error, disabled and success states. Avoid autoplay sound and scroll hijacking. Motion 150–300ms opacity/translate; respect reduced-motion. Use semantic headings, landmarks and skip link; WCAG 2.2 AA target.

## Media brief
Acquire wide hero aerial/ground photographs, Milestone interior (empty and decorated), both lawns, Island approach and rooms where approved, Oasis, real event details, parking/arrival and staff-approved accessible routes. Deliver responsive crops 16:9, 4:5, 3:2 with focal point metadata; descriptive alt for informative photos, empty alt for decorative. Use video only as optional muted loop after poster loads, with pause and reduced-motion fallback. No stock or generated image passed off as property photography.

## Handoff
Design desktop 1440, tablet 768 and mobile 390; verify at 320 width. Provide components and token library, interactive prototypes for enquiry, nav and lightbox, and asset inventory. This is a text specification, not a completed Figma design.
