import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PhotoGridWithLightbox from "@/components/PhotoGridWithLightbox";
import { SitePageShell } from "@/components/SiteChrome";
import { ESTATE_PHOTOS, SHOWCASE_MEDIA } from "@/lib/photoCatalog";

const siteUrl = (process.env.APP_URL || "https://thevishwanathfarms.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Celebration Decor | The Vishwanath Farms — Patna",
  description:
    "View lakeside varmala stages, golden walkway arches, marigold haldi setups, and floral mandaps at The Vishwanath Farms, Patna. Enquire via WhatsApp.",
  alternates: { canonical: "/decorations" },
  openGraph: {
    title: "Celebration Decor | The Vishwanath Farms — Patna",
    description:
      "Waterside twilight varmala steps, glowing golden arches, and floral styling set across our 15-acre Patna island estate.",
    url: `${siteUrl}/decorations`,
    images: [{ url: `${siteUrl}/photos/showcase/decor-waterside-varmala.jpg`, width: 1200, height: 800 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Celebration Decor | The Vishwanath Farms — Patna",
    description: "Waterside varmala stages and floral celebration decor at The Vishwanath Farms, Patna.",
    images: [`${siteUrl}/photos/showcase/decor-waterside-varmala.jpg`],
  },
};

export default function DecorationsPage() {
  const decorPhotos = ESTATE_PHOTOS.filter((p) => p.category === "decoration");

  return (
    <SitePageShell
      eyebrow="Celebration Styling · Decoration"
      title="Flowers, candlelight, and stages dressed with heart."
      subtitle="From sun-warmed marigold haldis to waterside twilight varmalas, every ceremony blends naturally with calm water reflections and open trees."
      storyQuote="Great decor never hides a place — it lets the lake, evening sky, and family joy shine even brighter."
      heroImage="/photos/decoration/imageye-imgi-13-624615244-18170099296388757-8557278277154204750-n.jpg"
      heroImageAlt="Candlelit golden orb ceiling walkway and floral wedding aisle at The Vishwanath Farms"
      heroImagePosition="center 45%"
      enquirySlug="both"
      enquiryEventType="Wedding"
    >
      <section className="editorial-section" style={{ borderTop: 0 }}>
        <div className="editorial-inner">
          <div className="celebs-grid" style={{ marginBottom: 56 }}>
            <article className="showcase-card">
              <div className="showcase-card-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SHOWCASE_MEDIA.decorVarmala}
                  alt="Waterside twilight varmala stage surrounded by warm lights at The Vishwanath Farms"
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="showcase-card-body">
                <span className="editorial-eyebrow" style={{ marginBottom: 4 }}>
                  Signature · Lakeside Vows
                </span>
                <h2 className="showcase-card-title">Waterside Twilight Varmala</h2>
                <p className="showcase-card-text">
                  Set beside calm lake water under warm fairy curtains so sunset reflections
                  mirror every garland exchange.
                </p>
              </div>
            </article>

            <article className="showcase-card">
              <div className="showcase-card-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SHOWCASE_MEDIA.decorGoldenArches}
                  alt="Glowing circular golden arches and marigold umbrellas welcoming guests"
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="showcase-card-body">
                <span className="editorial-eyebrow" style={{ marginBottom: 4 }}>
                  Pathways · Sangeet &amp; Haldi
                </span>
                <h2 className="showcase-card-title">Golden Walkway &amp; Florals</h2>
                <p className="showcase-card-text">
                  Glowing bulb-lit arches and fresh marigold umbrellas guide relatives
                  warmly into music and dancing under open skies.
                </p>
              </div>
            </article>
          </div>

          <div>
            <p className="editorial-eyebrow">
              {decorPhotos.length} Real Celebration Setups · Click Any Photo
            </p>
            <h2 className="editorial-h2" style={{ marginBottom: 28 }}>
              Moments crafted across our lawns &amp; island.
            </h2>
            <PhotoGridWithLightbox
              photos={decorPhotos}
              enquirySlug="both"
              enquiryEventType="Wedding"
            />
          </div>

          <div style={{ marginTop: 40, display: "flex", flexWrap: "wrap", gap: 12 }}>
            <Link href="/celebs" className="btn-primary btn-gold">
              Meet Our Celebrity Guests <ArrowRight size={15} />
            </Link>
            <Link href="/gallery" className="btn-outline-light">
              View All 51 Photos
            </Link>
          </div>
        </div>
      </section>
    </SitePageShell>
  );
}
