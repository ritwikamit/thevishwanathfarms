import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PhotoGridWithLightbox from "@/components/PhotoGridWithLightbox";
import { SitePageShell } from "@/components/SiteChrome";
import { ESTATE_PHOTOS, SHOWCASE_MEDIA } from "@/lib/photoCatalog";

const siteUrl = (process.env.APP_URL || "https://thevishwanathfarms.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "About & Architecture | The Vishwanath Farms, Patna",
  description:
    "Explore the columned arrival portico, 16-ft architectural glass hall, and lawn-facing suites at The Vishwanath Farms in Patna. Plan a private visit today.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About & Architecture | The Vishwanath Farms, Patna",
    description:
      "Built for unhurried family joy: explore our classical portico, 16-ft pillar-free glass hall, and quiet garden suites.",
    url: `${siteUrl}/about`,
    images: [{ url: `${siteUrl}/photos/showcase/front-portico.jpg`, width: 1200, height: 800 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About & Architecture | The Vishwanath Farms, Patna",
    description: "Explore our white stone portico, 16-ft glass hall, and lawn suites in Bairiya, Patna.",
    images: [`${siteUrl}/photos/showcase/front-portico.jpg`],
  },
};

const ARCH_CHAPTERS = [
  {
    src: SHOWCASE_MEDIA.frontPortico,
    alt: "Grand arrival colonnade with white stone pillars at The Vishwanath Farms",
    eyebrow: "01 · Arrival Portico",
    title: "A warm, dignified welcome.",
    body: "Step out beneath tall sunlit columns with flat, uncrowded doorstep drop-off so elders greet loved ones in peace.",
  },
  {
    src: SHOWCASE_MEDIA.frontGlassHall,
    alt: "Double-height 16-foot reflective glass facade of The Milestone hall",
    eyebrow: "02 · 16-Ft Glass Hall",
    title: "Close to sky and gardens.",
    body: "Instead of closed concrete walls, The Milestone surrounds guests with 16-ft glass and a 25-ft ceiling overlooking illuminated trees.",
  },
  {
    src: SHOWCASE_MEDIA.frontSuites,
    alt: "Two-storey luxury green-lawn suites with balconies overlooking resort lawns",
    eyebrow: "03 · Garden Suites",
    title: "Rest a few steps away.",
    body: "Quiet veranda and balcony suites open directly onto soft green lawns so grandparents and children never feel far from the joy.",
  },
];

export default function AboutPage() {
  const archPhotos = ESTATE_PHOTOS.filter((p) => p.category === "front-architecture");
  const courtyardPhotos = ESTATE_PHOTOS.filter(
    (p) => p.id === "vf-14" || p.id === "vf-15"
  );

  return (
    <SitePageShell
      eyebrow="About The Estate · Architecture"
      title="Shaped with light, space, and family warmth."
      subtitle="Most halls rush families in and out. We built 15 quiet acres pairing classical glass-and-stone architecture with veranda suites so every generation feels at ease."
      storyQuote="We wanted a place where elders smile in the morning sun, children run across soft lawns, and the architecture lets love stay center stage."
      heroImage={SHOWCASE_MEDIA.frontPortico}
      heroImageAlt="Grand white stone arrival colonnade and vintage car entrance at The Vishwanath Farms"
      heroImagePosition="center 48%"
      enquirySlug="the-milestone"
      enquiryEventType="Wedding"
    >
      <section className="editorial-section" style={{ borderTop: 0 }}>
        <div className="editorial-inner">
          <div className="sxo-trust-strip" aria-label="Architecture facts">
            <div className="sxo-trust-item">
              <span className="sxo-trust-val">15,000 sq ft</span>
              <span className="sxo-trust-lbl">Pillar-Free Glass Hall</span>
            </div>
            <div className="sxo-trust-item">
              <span className="sxo-trust-val">16 Ft × 25 Ft</span>
              <span className="sxo-trust-lbl">Glass Walls &amp; Ceiling</span>
            </div>
            <div className="sxo-trust-item">
              <span className="sxo-trust-val">30,000 sq ft</span>
              <span className="sxo-trust-lbl">Twin Green Lawns</span>
            </div>
            <div className="sxo-trust-item">
              <span className="sxo-trust-val">200 Cars</span>
              <span className="sxo-trust-lbl">Wide Estate Parking</span>
            </div>
          </div>

          <div className="showcase-arch-grid">
            {ARCH_CHAPTERS.map((chapter) => (
              <article key={chapter.title} className="showcase-card">
                <div className="showcase-card-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={chapter.src}
                    alt={chapter.alt}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="showcase-card-body">
                  <span className="editorial-eyebrow" style={{ marginBottom: 4 }}>
                    {chapter.eyebrow}
                  </span>
                  <h2 className="showcase-card-title">{chapter.title}</h2>
                  <p className="showcase-card-text">{chapter.body}</p>
                </div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 64 }}>
            <p className="editorial-eyebrow">Architecture Photos · Click to Enlarge</p>
            <h2 className="editorial-h2" style={{ marginBottom: 28 }}>
              Closer look at every facade &amp; courtyard.
            </h2>
            <PhotoGridWithLightbox
              photos={[...archPhotos, ...courtyardPhotos]}
              enquirySlug="the-milestone"
              enquiryEventType="Wedding"
            />
          </div>

          <div style={{ marginTop: 40, display: "flex", flexWrap: "wrap", gap: 12 }}>
            <Link href="/ambience" className="btn-primary btn-gold">
              Explore the Private Island <ArrowRight size={15} />
            </Link>
            <Link href="/decorations" className="btn-outline-light">
              See Celebration Decor <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </SitePageShell>
  );
}
