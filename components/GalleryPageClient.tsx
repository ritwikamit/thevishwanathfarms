"use client";

import { useState } from "react";
import PhotoGridWithLightbox from "@/components/PhotoGridWithLightbox";
import { SitePageShell, trackSiteEvent } from "@/components/SiteChrome";
import { ESTATE_PHOTOS, type EstatePhoto, type PhotoCategory } from "@/lib/photoCatalog";

type GalleryFilter = "all" | PhotoCategory;

const FILTER_LABELS: { key: GalleryFilter; label: string; count: number }[] = [
  { key: "all", label: "All Photos", count: ESTATE_PHOTOS.length },
  {
    key: "front-architecture",
    label: "Architecture",
    count: ESTATE_PHOTOS.filter((p) => p.category === "front-architecture").length,
  },
  {
    key: "ambience",
    label: "Island & Ambience",
    count: ESTATE_PHOTOS.filter((p) => p.category === "ambience").length,
  },
  {
    key: "decoration",
    label: "Decoration",
    count: ESTATE_PHOTOS.filter((p) => p.category === "decoration").length,
  },
  {
    key: "guests",
    label: "Celeb Guests",
    count: ESTATE_PHOTOS.filter((p) => p.category === "guests").length,
  },
];

export default function GalleryPageClient() {
  const [filter, setFilter] = useState<GalleryFilter>("all");

  const visiblePhotos: EstatePhoto[] =
    filter === "all"
      ? ESTATE_PHOTOS
      : ESTATE_PHOTOS.filter((item) => item.category === filter);

  return (
    <SitePageShell
      eyebrow="Complete Visual Archive · 51 Estate Photographs"
      title="Every lawn, archway, and twilight glow in one place."
      subtitle="See how morning sunlight touches our white portico, how still water mirrors the Island at dusk, and how real families and renowned guests have lived moments here."
      storyQuote="Look closer — you can almost feel the evening breeze off the lake."
      heroImage="/photos/showcase/cottages-twilight.jpg"
      heroImageAlt="Veranda guest suites and emerald estate lawns glowing under twilight at The Vishwanath Farms"
      heroImagePosition="center 55%"
    >
      <section className="editorial-section" style={{ borderTop: 0, paddingTop: 48 }}>
        <div className="editorial-inner">
          <div
            className="tab-row"
            role="tablist"
            aria-label="Gallery photo categories"
          >
            {FILTER_LABELS.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`tab-btn${active ? " is-active" : ""}`}
                  onClick={() => {
                    setFilter(tab.key);
                    trackSiteEvent("gallery_filter", { category: tab.key });
                  }}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>

          <PhotoGridWithLightbox
            photos={visiblePhotos}
            enquirySlug={filter === "ambience" ? "the-island" : "both"}
            enquiryEventType="Wedding"
          />
        </div>
      </section>
    </SitePageShell>
  );
}
