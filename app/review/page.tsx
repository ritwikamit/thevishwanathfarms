import type { Metadata } from "next";
import ReviewGenerator from "@/components/ReviewGenerator";
import { SitePageShell } from "@/components/SiteChrome";

const siteUrl = (process.env.APP_URL || "https://thevishwanathfarms.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Review Us on Google | The Vishwanath Farms — 4.6★ Rated",
  description:
    "Share your celebration memory at The Vishwanath Farms, Patna. Generate a warm custom review in seconds, copy it, and post straight to Google.",
  alternates: { canonical: "/review" },
  openGraph: {
    title: "Review Us on Google | The Vishwanath Farms — 4.6★ Rated",
    description:
      "Compose a heartfelt review in seconds and post directly to The Vishwanath Farms (4.6★ across 1,000+ Google reviews).",
    url: `${siteUrl}/review`,
    images: [{ url: `${siteUrl}/assets/images/hero-poster.jpg`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Review Us on Google | The Vishwanath Farms — 4.6★ Rated",
    description: "Create & post your Google review for The Vishwanath Farms in seconds.",
    images: [`${siteUrl}/assets/images/hero-poster.jpg`],
  },
};

export default function ReviewPage() {
  return (
    <SitePageShell
      eyebrow="4.6 ★ Across 1,000+ Reviews · Review Us"
      title="Share a memory from your time here."
      subtitle="Whether your family danced beneath golden arches, crossed the Island bridge at twilight, or rested in our garden suites, your kind words guide future families."
      storyQuote="Every honest note from a guest becomes part of the warmth that welcomes the next family."
      heroImage="/photos/showcase/gazebo-night.jpg"
      heroImageAlt="Illuminated woodland gazebo and green twilight lawns at The Vishwanath Farms"
      heroImagePosition="center 55%"
    >
      <section className="editorial-section" style={{ borderTop: 0 }}>
        <div className="editorial-inner">
          <ReviewGenerator />
        </div>
      </section>
    </SitePageShell>
  );
}
