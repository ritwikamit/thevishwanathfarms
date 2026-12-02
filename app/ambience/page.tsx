import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PhotoGridWithLightbox from "@/components/PhotoGridWithLightbox";
import { SitePageShell } from "@/components/SiteChrome";
import { ESTATE_PHOTOS, SHOWCASE_MEDIA } from "@/lib/photoCatalog";

const siteUrl = (process.env.APP_URL || "https://thevishwanathfarms.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Island & Ambience | The Vishwanath Farms Resort, Patna",
  description:
    "Step across the private island bridge surrounded by 50,000 sq ft of tranquil lake water, glowing Oasis domes, and shaded lawns in Patna. Plan a visit.",
  alternates: { canonical: "/ambience" },
  openGraph: {
    title: "Island & Ambience | The Vishwanath Farms Resort, Patna",
    description:
      "Bihar's tranquil private island resort: cross our signature bridge over ~50,000 sq ft of mirror water surrounded by orchards and glowing domes.",
    url: `${siteUrl}/ambience`,
    images: [{ url: `${siteUrl}/photos/showcase/island-bridge.jpg`, width: 1200, height: 900 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Island & Ambience | The Vishwanath Farms Resort, Patna",
    description: "Private island sanctuary over ~50,000 sq ft of calm lake water in Patna.",
    images: [`${siteUrl}/photos/showcase/island-bridge.jpg`],
  },
};

export default function AmbiencePage() {
  const ambiencePhotos = ESTATE_PHOTOS.filter((p) => p.category === "ambience");

  return (
    <SitePageShell
      eyebrow="Private Island Sanctuary · Ambience"
      title="An island of calm water, birdsong, and golden dusk."
      subtitle="Cross our private bridge onto a quiet island wrapped in ~50,000 sq ft of still mirror water — built for families seeking resort calm and privacy away from noise."
      storyQuote="Stand on the Island bridge at twilight when the breeze cools the water — you forget how close you still are to the city."
      heroImage={SHOWCASE_MEDIA.oasisNightWalk}
      heroImageAlt="Warm evening lights reflecting over tranquil water along the island lakefront at The Vishwanath Farms"
      heroImagePosition="center center"
      enquirySlug="the-island"
      enquiryEventType="Luxury Resort Stay & Gathering"
    >
      <section className="editorial-section" style={{ borderTop: 0 }}>
        <div className="editorial-inner">
          <div className="island-sanctuary-split" style={{ marginTop: 0, paddingTop: 0, borderTop: 0 }}>
            <div className="island-hero-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={SHOWCASE_MEDIA.islandBridge}
                alt="Aerial view of the private island bridge surrounded by tranquil water at The Vishwanath Farms"
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            </div>

            <div>
              <p className="editorial-eyebrow">The Heart of The Resort</p>
              <h2 className="editorial-h2">
                Crossing the water bridge feels like another world.
              </h2>
              <p className="editorial-lead" style={{ marginBottom: 24 }}>
                As guests walk over calm emerald water toward our shaded gazebos, stone
                fountains, and twilight trails, stress fades effortlessly — creating the
                quiet magic every family hopes their celebration will feel like.
              </p>

              <div className="fact-strip" style={{ marginBottom: 28 }}>
                <div
                  className="fact-item"
                  style={{
                    background: "rgba(250, 247, 239, 0.08)",
                    borderColor: "rgba(203, 176, 97, 0.25)",
                  }}
                >
                  <span className="fact-item-label" style={{ color: "#e2cb7f" }}>
                    The Island Lawn
                  </span>
                  <span className="fact-item-val">20,000 sq ft secluded island</span>
                </div>
                <div
                  className="fact-item"
                  style={{
                    background: "rgba(250, 247, 239, 0.08)",
                    borderColor: "rgba(203, 176, 97, 0.25)",
                  }}
                >
                  <span className="fact-item-label" style={{ color: "#e2cb7f" }}>
                    The Oasis Lake
                  </span>
                  <span className="fact-item-val">~50,000 sq ft mirror water</span>
                </div>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <Link href="/decorations" className="btn-primary btn-gold">
                  See Island Decor <ArrowRight size={15} />
                </Link>
                <Link href="/about" className="btn-outline-light">
                  Explore Resort Architecture
                </Link>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 64 }}>
            <p className="editorial-eyebrow">
              {ambiencePhotos.length} Island &amp; Lakefront Views
            </p>
            <h2 className="editorial-h2" style={{ marginBottom: 28 }}>
              Morning sun, evening lights &amp; lakeside stillness.
            </h2>
            <PhotoGridWithLightbox
              photos={ambiencePhotos}
              enquirySlug="the-island"
              enquiryEventType="Luxury Resort Stay & Gathering"
            />
          </div>
        </div>
      </section>
    </SitePageShell>
  );
}
