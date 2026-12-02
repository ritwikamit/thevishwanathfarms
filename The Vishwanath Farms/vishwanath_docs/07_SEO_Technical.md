# Technical SEO and launch
Use server-rendered HTML for every indexable route; unique metadata via Next.js generateMetadata; self-referencing absolute canonical on primary domain, OG images and descriptive social cards. XML sitemap includes only canonical published 200 URLs, with real lastmod when available. Robots allows public content; protect staging with auth plus noindex; noindex thank-you and preview. Do not block a URL in robots if relying on crawler seeing its noindex. Normalize HTTP→HTTPS, www/non-www and slash policy using one-hop permanent redirects. Return actual 404 for missing content. No indexable filter duplicates.

## New website launch
Confirm the production domain with the owner, configure DNS and HTTPS, verify Search Console, submit the sitemap and monitor indexing and 404 errors.

## Schema starter (verify final domain and visible content)
```json
{
 "@context":"https://schema.org",
 "@type":"LocalBusiness",
 "@id":"https://example.com/#business",
 "name":"The Vishwanath Farms",
 "url":"https://example.com/",
 "telephone":"+919955997964",
 "address":{"@type":"PostalAddress","streetAddress":"Bairiya Chakbairiya Road, Bairiya","addressLocality":"Patna","addressRegion":"Bihar","postalCode":"800007","addressCountry":"IN"},
 "sameAs":["https://www.instagram.com/the.vishwanath.farms/","https://www.facebook.com/TheVishwanathFarms/"]
}
```
Replace placeholder domain and IDs before launch; add approved logo, images, hours and coordinates when confirmed. Use WebSite and BreadcrumbList as appropriate. No invented reviews, ratings, priceRange, public Event schema for private weddings, or hotel classification. FAQ content useful even without rich-result eligibility. Validate via Schema.org validator and Google Rich Results Test; schema does not guarantee rich results.

## Checks
Crawl staging and production; inspect rendered HTML, canonical, HTTP status, robots, sitemap, internal links, mobile rendering and social previews. Use PageSpeed Insights and field CWV; targets LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 p75. Monitor GSC coverage and search performance weekly after launch. Sources: https://developers.google.com/search/docs/appearance/structured-data/local-business ; https://developers.google.com/search/docs/appearance/page-experience
