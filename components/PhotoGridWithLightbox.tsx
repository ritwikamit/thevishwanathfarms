"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import EnquiryModal from "@/components/EnquiryModal";
import { trackSiteEvent } from "@/components/SiteChrome";
import type { EstatePhoto, PhotoCategory } from "@/lib/photoCatalog";

const CATEGORY_READABLE: Record<PhotoCategory, string> = {
  "front-architecture": "Front Architecture",
  ambience: "Ambience & Private Island",
  decoration: "Celebration Decor",
  guests: "Celebrity Guests",
};

export default function PhotoGridWithLightbox({
  photos,
  enquirySlug = "both",
  enquiryEventType = "Wedding",
}: {
  photos: EstatePhoto[];
  enquirySlug?: string;
  enquiryEventType?: string;
}) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const stepLightbox = useCallback(
    (delta: number) => {
      setLightboxIndex((prev) => {
        if (prev === null || photos.length === 0) return null;
        return (prev + delta + photos.length) % photos.length;
      });
    },
    [photos.length]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (lightboxIndex !== null && e.key === "ArrowRight") {
        stepLightbox(1);
      } else if (lightboxIndex !== null && e.key === "ArrowLeft") {
        stepLightbox(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, stepLightbox]);

  const activePhoto =
    lightboxIndex !== null && photos[lightboxIndex] ? photos[lightboxIndex] : null;

  return (
    <>
      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            className="gallery-tile"
            onClick={() => setLightboxIndex(index)}
            aria-label={`View ${photo.title}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.src}
              alt={photo.caption}
              loading={index < 3 ? "eager" : "lazy"}
              decoding="async"
              referrerPolicy="no-referrer"
              style={
                photo.category === "guests" ? { objectPosition: "center top" } : undefined
              }
            />
            <div className="gallery-tile-overlay">
              <span className="gallery-tile-cat">
                {photo.guestName || CATEGORY_READABLE[photo.category]}
              </span>
              <span className="gallery-tile-title">{photo.title}</span>
            </div>
          </button>
        ))}
      </div>

      {activePhoto && lightboxIndex !== null && (
        <div
          className="overlay-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div className="lightbox-stage" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                flexWrap: "wrap",
              }}
            >
              <div>
                <p
                  className="editorial-eyebrow"
                  style={{ color: "#e2cb7f", marginBottom: 4 }}
                >
                  {activePhoto.guestName || CATEGORY_READABLE[activePhoto.category]} ·{" "}
                  {lightboxIndex + 1} / {photos.length}
                </p>
                <h2
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: "clamp(22px, 2.8vw, 32px)",
                    fontWeight: 600,
                    margin: 0,
                    color: "var(--cream)",
                  }}
                >
                  {activePhoto.title}
                </h2>
              </div>

              <button
                type="button"
                className="modal-close"
                style={{ position: "static" }}
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo preview"
              >
                <X size={18} />
              </button>
            </div>

            <div className="lightbox-img-box">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={activePhoto.originalSrc} alt={activePhoto.caption} />
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 14,
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontSize: 14,
                  lineHeight: 1.55,
                  color: "rgba(250, 247, 239, 0.88)",
                  maxWidth: 620,
                }}
              >
                {activePhoto.caption}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <button
                  type="button"
                  className="btn-outline-dark"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous photo"
                >
                  <ChevronLeft size={16} /> Prev
                </button>
                <button
                  type="button"
                  className="btn-outline-dark"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next photo"
                >
                  Next <ChevronRight size={16} />
                </button>
                <button
                  type="button"
                  className="btn-primary btn-gold"
                  onClick={() => {
                    setLightboxIndex(null);
                    setEnquiryOpen(true);
                  }}
                >
                  Enquire Now <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <EnquiryModal
        open={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        initialVenueSlug={enquirySlug}
        initialEventType={enquiryEventType}
        onTrackEvent={trackSiteEvent}
      />
    </>
  );
}
