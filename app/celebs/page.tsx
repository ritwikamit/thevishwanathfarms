import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PhotoGridWithLightbox from "@/components/PhotoGridWithLightbox";
import { SitePageShell } from "@/components/SiteChrome";
import { CELEB_GUESTS, ESTATE_PHOTOS } from "@/lib/photoCatalog";

const siteUrl = (process.env.APP_URL || "https://thevishwanathfarms.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Celebrity Guests | The Vishwanath Farms — Patna",
  description:
    "See Akshara Singh and Karishma Sharma visiting The Vishwanath Farms in Patna for calm island privacy, sunlit lawns, and gracious hospitality.",
  alternates: { canonical: "/celebs" },
  openGraph: {
    title: "Celebrity Guests | The Vishwanath Farms — Patna",
    description:
      "Trusted by renowned film and television artists for tranquil private island grounds and warm Patna hospitality.",
    url: `${siteUrl}/celebs`,
    images: [
      {
        url: `${siteUrl}/photos/guests/akshara-singh/imageye-imgi-46-617870167-18067434968207467-2907106145881665471-n.jpg`,
        width: 1080,
        height: 1350,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Celebrity Guests | The Vishwanath Farms — Patna",
    description: "Akshara Singh & Karishma Sharma moments at The Vishwanath Farms, Patna.",
  },
};

export default function CelebsPage() {
  const guestPhotos = ESTATE_PHOTOS.filter((p) => p.category === "guests");

  return (
    <SitePageShell
      eyebrow="Notable Arrivals · Warm Memories"
      title="Where renowned artists feel at ease."
      subtitle="People surrounded by cameras value quiet space most. Artists choose our private island grounds for calm mornings, sunlit lawns, and genuine Patna warmth."
      storyQuote="True hospitality isn't loud — it lets every guest, celebrity or family elder, walk through calm trees feeling unhurried."
      heroImage="/photos/guests/akshara-singh/imageye-imgi-12-618697647-18055808279354311-5166824951306152193-n.jpg"
      heroImageAlt="Akshara Singh amidst illuminated evening garden lights at The Vishwanath Farms"
      heroImagePosition="center 22%"
      enquirySlug="both"
      enquiryEventType="Luxury Resort Stay & Gathering"
    >
      <section className="editorial-section" style={{ borderTop: 0 }}>
        <div className="editorial-inner">
          <div className="celebs-grid" style={{ marginBottom: 60 }}>
            {CELEB_GUESTS.map((guest) => (
              <article key={guest.name} className="celeb-card">
                <div className="celeb-photos-pair">
                  {guest.photos.map((photo) => (
                    <div key={photo.src} className="celeb-photo-frame">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <p className="editorial-eyebrow" style={{ marginBottom: 6 }}>
                    {guest.role}
                  </p>
                  <h2 className="showcase-card-title" style={{ marginBottom: 8 }}>
                    {guest.name}
                  </h2>
                  <p className="showcase-card-text">{guest.visitNote}</p>
                </div>
              </article>
            ))}
          </div>

          <div>
            <p className="editorial-eyebrow">Guest Portraits · Click to Enlarge</p>
            <h2 className="editorial-h2" style={{ marginBottom: 28 }}>
              Moments captured across the resort lawns.
            </h2>
            <PhotoGridWithLightbox
              photos={guestPhotos}
              enquirySlug="both"
              enquiryEventType="Luxury Resort Stay & Gathering"
            />
          </div>

          <div style={{ marginTop: 40, display: "flex", flexWrap: "wrap", gap: 12 }}>
            <Link href="/review" className="btn-primary btn-gold">
              Share Your Review <ArrowRight size={15} />
            </Link>
            <Link href="/gallery" className="btn-outline-light">
              Explore Full Resort Gallery
            </Link>
          </div>
        </div>
      </section>
    </SitePageShell>
  );
}
