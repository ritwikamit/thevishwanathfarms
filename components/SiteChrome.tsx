"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUp, ExternalLink, Phone, X } from "lucide-react";
import EnquiryModal, { LegalModal } from "@/components/EnquiryModal";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export const VENUE_PHONE_TEL = "tel:+919955997964";
export const VENUE_WHATSAPP_URL =
  "https://wa.me/919955997964?text=Hello%20The%20Vishwanath%20Farms%2C%20I%20would%20like%20to%20enquire%20about%20hosting%20an%20event.";
export const VENUE_MAPS_URL =
  "https://www.google.com/maps?ftid=0x39f2a160bce1ade5:0x54532776d4d90ce3";
export const AGENCY_WHATSAPP_URL =
  "https://wa.me/917766833773?text=Hello%2C%20I%20visited%20The%20Vishwanath%20Farms%20website%20and%20would%20like%20to%20enquire.";
export const FOOTER_REEL_MP4 =
  process.env.NEXT_PUBLIC_FOOTER_REEL_URL || "/assets/videos/footer-reel.mp4";
export const FOOTER_REEL_URL =
  "https://www.instagram.com/reel/DaDEP9rMsuy/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==";

export function scrollPageToTop() {
  if (typeof window === "undefined") return;
  window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
}

export function trackSiteEvent(name: string, props: Record<string, string>) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("vf:analytics", { detail: { name, props } }));
}

export function SiteHeader({
  onOpenMenu,
  onOpenEnquiry,
  onHomeNavigate,
  navMenuRef,
  navPillRef,
}: {
  onOpenMenu: () => void;
  onOpenEnquiry: () => void;
  onHomeNavigate?: () => void;
  navMenuRef?: React.RefObject<HTMLButtonElement | null>;
  navPillRef?: React.RefObject<HTMLButtonElement | null>;
}) {
  const pathname = usePathname();

  const handleLinkClick = (targetPath: string) => {
    if (targetPath === "/" && pathname === "/" && onHomeNavigate) {
      onHomeNavigate();
      return;
    }
    scrollPageToTop();
  };

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <div className="nav-left">
          <button
            type="button"
            className="nav-link lbl"
            ref={navMenuRef}
            onClick={onOpenMenu}
          >
            <span className="burger" aria-hidden="true" />
            <span>MENU</span>
          </button>
          <Link
            href="/about"
            className={`nav-link lbl nav-about${pathname === "/about" ? " is-current" : ""}`}
            aria-current={pathname === "/about" ? "page" : undefined}
            onClick={() => handleLinkClick("/about")}
          >
            ABOUT
          </Link>
          <Link
            href="/ambience"
            className={`nav-link lbl nav-about${pathname === "/ambience" ? " is-current" : ""}`}
            aria-current={pathname === "/ambience" ? "page" : undefined}
            onClick={() => handleLinkClick("/ambience")}
          >
            AMBIENCE
          </Link>
        </div>

        <Link
          href="/"
          className="nav-logo-transparent"
          aria-label="The Vishwanath Farms — Home"
          onClick={(e) => {
            if (pathname === "/" && onHomeNavigate) {
              e.preventDefault();
              onHomeNavigate();
            } else {
              scrollPageToTop();
            }
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/images/vishwanath-logo.png"
            alt="The Vishwanath Farms"
            className="nav-logo-img"
            decoding="async"
          />
        </Link>

        <div className="nav-right">
          <Link
            href="/celebs"
            className={`nav-link lbl nav-about${pathname === "/celebs" ? " is-current" : ""}`}
            aria-current={pathname === "/celebs" ? "page" : undefined}
            onClick={() => handleLinkClick("/celebs")}
          >
            CELEBS
          </Link>
          <Link
            href="/review"
            className={`nav-link lbl nav-about${pathname === "/review" ? " is-current" : ""}`}
            aria-current={pathname === "/review" ? "page" : undefined}
            onClick={() => handleLinkClick("/review")}
          >
            REVIEW US
          </Link>
          <button
            type="button"
            className="pill lbl"
            ref={navPillRef}
            onClick={onOpenEnquiry}
          >
            ENQUIRE
          </button>
        </div>
      </div>
    </header>
  );
}

export function SiteDrawer({
  open,
  onClose,
  onOpenEnquiry,
  onLocationNavigate,
  onHomeNavigate,
}: {
  open: boolean;
  onClose: () => void;
  onOpenEnquiry: () => void;
  onLocationNavigate?: () => void;
  onHomeNavigate?: () => void;
}) {
  const pathname = usePathname();
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (open && panelRef.current) {
      panelRef.current.scrollTop = 0;
    }
  }, [open]);

  const handleMenuRouteClick = (targetPath: string, e?: React.MouseEvent) => {
    onClose();
    if (targetPath === "/" && pathname === "/" && onHomeNavigate) {
      e?.preventDefault();
      onHomeNavigate();
      return;
    }
    scrollPageToTop();
  };

  return (
    <div
      className={`drawer-backdrop${open ? " is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      aria-label="Site navigation"
      onClick={onClose}
    >
      <aside
        ref={panelRef}
        className="drawer-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="drawer-header">
            <div className="drawer-logo-wrap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/images/vishwanath-logo.png"
                alt="The Vishwanath Farms"
                className="drawer-logo-img"
              />
            </div>
            <button
              type="button"
              className="drawer-close"
              onClick={onClose}
              aria-label="Close navigation menu"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="drawer-nav" aria-label="Main navigation">
            <Link
              href="/"
              className={`drawer-nav-item${pathname === "/" ? " is-active" : ""}`}
              aria-current={pathname === "/" ? "page" : undefined}
              onClick={(e) => handleMenuRouteClick("/", e)}
            >
              <span>01 · Home</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/about"
              className={`drawer-nav-item${pathname === "/about" ? " is-active" : ""}`}
              aria-current={pathname === "/about" ? "page" : undefined}
              onClick={() => handleMenuRouteClick("/about")}
            >
              <span>02 · About &amp; Architecture</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/ambience"
              className={`drawer-nav-item${pathname === "/ambience" ? " is-active" : ""}`}
              aria-current={pathname === "/ambience" ? "page" : undefined}
              onClick={() => handleMenuRouteClick("/ambience")}
            >
              <span>03 · Island &amp; Ambience</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/decorations"
              className={`drawer-nav-item${pathname === "/decorations" ? " is-active" : ""}`}
              aria-current={pathname === "/decorations" ? "page" : undefined}
              onClick={() => handleMenuRouteClick("/decorations")}
            >
              <span>04 · Celebration Decor</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/celebs"
              className={`drawer-nav-item${pathname === "/celebs" ? " is-active" : ""}`}
              aria-current={pathname === "/celebs" ? "page" : undefined}
              onClick={() => handleMenuRouteClick("/celebs")}
            >
              <span>05 · Celebrity Guests</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/gallery"
              className={`drawer-nav-item${pathname === "/gallery" ? " is-active" : ""}`}
              aria-current={pathname === "/gallery" ? "page" : undefined}
              onClick={() => handleMenuRouteClick("/gallery")}
            >
              <span>06 · Complete Gallery</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/review"
              className={`drawer-nav-item${pathname === "/review" ? " is-active" : ""}`}
              aria-current={pathname === "/review" ? "page" : undefined}
              onClick={() => handleMenuRouteClick("/review")}
            >
              <span>07 · Review Us</span>
              <ArrowRight size={15} />
            </Link>
            {onLocationNavigate ? (
              <button
                type="button"
                className="drawer-nav-item"
                onClick={onLocationNavigate}
              >
                <span>08 · Location &amp; Map</span>
                <ArrowRight size={15} />
              </button>
            ) : (
              <Link href="/#location" className="drawer-nav-item" onClick={onClose}>
                <span>08 · Location &amp; Map</span>
                <ArrowRight size={15} />
              </Link>
            )}
            <button
              type="button"
              className="drawer-nav-item"
              onClick={() => {
                onClose();
                onOpenEnquiry();
              }}
            >
              <span>09 · Enquire Now</span>
              <ArrowRight size={15} />
            </button>
          </nav>
        </div>

        <div className="drawer-footer-actions">
          <a
            href={VENUE_PHONE_TEL}
            className="drawer-btn-outline"
            onClick={() => trackSiteEvent("contact_click", { channel: "phone", page: "menu" })}
          >
            <Phone size={15} /> Call Venue Concierge
          </a>
          <a
            href={VENUE_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary btn-gold"
            style={{ width: "100%" }}
            onClick={() =>
              trackSiteEvent("contact_click", { channel: "whatsapp", page: "menu" })
            }
          >
            <WhatsAppIcon size={15} /> WhatsApp Enquiry
          </a>
        </div>
      </aside>
    </div>
  );
}

export function SiteFooter({
  onOpenEnquiry,
  onOpenLegal,
  onHomeNavigate,
  footerBoxRef,
  footerVideoRef,
}: {
  onOpenEnquiry: () => void;
  onOpenLegal: (mode: "privacy" | "terms") => void;
  onHomeNavigate?: () => void;
  footerBoxRef?: React.RefObject<HTMLElement | null>;
  footerVideoRef?: React.RefObject<HTMLVideoElement | null>;
}) {
  const pathname = usePathname();
  const [footerVideoError, setFooterVideoError] = useState(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || shouldLoadVideo || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: "550px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoadVideo]);

  return (
    <div className="footer-outer-frame" ref={sentinelRef}>
      <footer className="footer-edgy-box" ref={footerBoxRef}>
        {!footerVideoError && (
          <video
            ref={footerVideoRef}
            className="bg-video-layer"
            src={shouldLoadVideo ? FOOTER_REEL_MP4 : undefined}
            poster="/assets/images/footer-poster.jpg"
            autoPlay
            loop
            muted
            playsInline
            preload={shouldLoadVideo ? "metadata" : "none"}
            onCanPlay={(e) => {
              e.currentTarget.play().catch(() => {});
            }}
            onError={() => setFooterVideoError(true)}
          />
        )}
        <div className="footer-video-fade" aria-hidden="true" />

        <div className="footer-inner">
          <div className="footer-top-bar">
            <div className="footer-links">
              <Link
                href="/"
                className="footer-link"
                onClick={(e) => {
                  if (pathname === "/" && onHomeNavigate) {
                    e.preventDefault();
                    onHomeNavigate();
                  } else {
                    scrollPageToTop();
                  }
                }}
              >
                Home
              </Link>
              <Link href="/about" className="footer-link" onClick={scrollPageToTop}>
                About
              </Link>
              <Link href="/ambience" className="footer-link" onClick={scrollPageToTop}>
                Ambience
              </Link>
              <Link href="/decorations" className="footer-link" onClick={scrollPageToTop}>
                Decor
              </Link>
              <Link href="/celebs" className="footer-link" onClick={scrollPageToTop}>
                Celebs
              </Link>
              <Link href="/gallery" className="footer-link" onClick={scrollPageToTop}>
                Gallery
              </Link>
              <Link href="/review" className="footer-link" onClick={scrollPageToTop}>
                Review Us
              </Link>
              <a
                href="https://www.instagram.com/the.vishwanath.farms/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                Instagram
              </a>
              <button
                type="button"
                className="footer-link"
                onClick={() => onOpenLegal("privacy")}
              >
                Privacy
              </button>
              <button
                type="button"
                className="footer-link"
                onClick={() => onOpenLegal("terms")}
              >
                Terms
              </button>
            </div>

            <button type="button" className="pill lbl" onClick={onOpenEnquiry}>
              ENQUIRE
            </button>
          </div>

          <div className="footer-center">
            <Link
              href="/"
              className="footer-logo-halo"
              aria-label="The Vishwanath Farms — Home"
              onClick={(e) => {
                if (pathname === "/" && onHomeNavigate) {
                  e.preventDefault();
                  onHomeNavigate();
                } else {
                  scrollPageToTop();
                }
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/images/vishwanath-logo.png"
                alt="The Vishwanath Farms"
                className="footer-logo-big"
              />
            </Link>

            <p className="footer-tagline">
              15 acres of open green lawns, calm island waters, and warm Patna hospitality —
              built for celebrations families remember for decades.
            </p>

            <div className="footer-cta-row">
              <button
                type="button"
                className="btn-primary btn-gold"
                onClick={onOpenEnquiry}
              >
                Enquire Now <ArrowRight size={15} />
              </button>
              <a
                href={VENUE_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light"
                onClick={() =>
                  trackSiteEvent("contact_click", {
                    channel: "whatsapp",
                    page: "footer",
                  })
                }
              >
                <WhatsAppIcon size={15} /> WhatsApp
              </a>
            </div>

            {footerVideoError && (
              <a
                href={FOOTER_REEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-reel-fallback"
              >
                Watch Celebration Film on Instagram <ExternalLink size={12} />
              </a>
            )}
          </div>

          <div className="footer-bottom-row">
            <p className="footer-copy">
              &copy; {new Date().getFullYear()} The Vishwanath Farms. All rights
              reserved.
            </p>

            <div className="agency-credit">
              <span>Designed and developed by</span>
              <a
                href={AGENCY_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="agency-logo-link"
                aria-label="Enquire with design agency on WhatsApp"
                title="Click to enquire on WhatsApp"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/images/agency-logo.png"
                  alt="Design and development agency"
                  className="agency-logo-img"
                />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function SitePageShell({
  eyebrow,
  title,
  subtitle,
  storyQuote,
  heroImage,
  heroImageAlt,
  heroImagePosition,
  enquirySlug = "both",
  enquiryEventType = "Wedding",
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  storyQuote?: string;
  heroImage: string;
  heroImageAlt: string;
  heroImagePosition?: string;
  enquirySlug?: string;
  enquiryEventType?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<"privacy" | "terms" | null>(null);
  const footerVideoRef = useRef<HTMLVideoElement>(null);
  const scrollTrailRef = useRef<SVGCircleElement>(null);

  const openEnquiry = useCallback(() => {
    setMenuOpen(false);
    setEnquiryOpen(true);
  }, []);

  useEffect(() => {
    if (!window.location.hash) {
      scrollPageToTop();
    }
  }, [pathname]);

  useEffect(() => {
    const v = footerVideoRef.current;
    if (v) {
      v.muted = true;
      v.play().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setEnquiryOpen(false);
        setLegalModal(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const circumference = 2 * Math.PI * 22;
    const syncTrail = () => {
      const circle = scrollTrailRef.current;
      if (!circle) return;
      const docEl = document.documentElement;
      const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      circle.style.strokeDashoffset = String(circumference * (1 - progress));
    };
    syncTrail();
    window.addEventListener("scroll", syncTrail, { passive: true });
    window.addEventListener("resize", syncTrail, { passive: true });
    return () => {
      window.removeEventListener("scroll", syncTrail);
      window.removeEventListener("resize", syncTrail);
    };
  }, []);

  return (
    <div className="gallery-page-wrap">
      <SiteDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onOpenEnquiry={openEnquiry}
      />

      <div className="gallery-hero-bar">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={heroImage}
          alt={heroImageAlt}
          className="subpage-hero-bg"
          style={{ objectPosition: heroImagePosition || "center center" }}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
        />
        <div className="subpage-hero-scrim" aria-hidden="true" />

        <SiteHeader
          onOpenMenu={() => setMenuOpen(true)}
          onOpenEnquiry={openEnquiry}
        />

        <div className="editorial-inner gallery-hero-content">
          <p className="editorial-eyebrow" style={{ color: "#e2cb7f" }}>
            {eyebrow}
          </p>
          <h1 className="hero-headline" style={{ maxWidth: 920 }}>
            {title}
          </h1>
          <p className="hero-subcopy" style={{ marginBottom: 0 }}>
            {subtitle}
          </p>
        </div>
      </div>

      {storyQuote && (
        <div className="subpage-story-band">
          <p className="subpage-story-quote">{storyQuote}</p>
        </div>
      )}

      <main>{children}</main>

      <SiteFooter
        onOpenEnquiry={openEnquiry}
        onOpenLegal={(mode) => setLegalModal(mode)}
        footerVideoRef={footerVideoRef}
      />

      {/* Mobile sticky contact bar */}
      <div className="mobile-bar" role="region" aria-label="Quick contact actions">
        <a
          href={VENUE_PHONE_TEL}
          className="mobile-bar-btn"
          onClick={() =>
            trackSiteEvent("contact_click", { channel: "phone", page: "bar" })
          }
        >
          Call
        </a>
        <a
          href={VENUE_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-bar-btn"
          style={{ gap: 6 }}
          onClick={() =>
            trackSiteEvent("contact_click", { channel: "whatsapp", page: "bar" })
          }
        >
          <WhatsAppIcon size={14} /> WhatsApp
        </a>
        <button
          type="button"
          className="mobile-bar-btn mobile-bar-btn--primary"
          onClick={openEnquiry}
        >
          Enquire
        </button>
      </div>

      <button
        type="button"
        className="scroll-up-btn"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll back to top"
        title="Back to top"
      >
        <svg className="scroll-up-svg" viewBox="0 0 52 52" aria-hidden="true">
          <circle
            cx="26"
            cy="26"
            r="22"
            fill="none"
            stroke="rgba(250, 247, 239, 0.2)"
            strokeWidth="2.5"
          />
          <circle
            ref={scrollTrailRef}
            cx="26"
            cy="26"
            r="22"
            fill="none"
            stroke="#cbb061"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 22}
            strokeDashoffset={2 * Math.PI * 22}
            transform="rotate(-90 26 26)"
          />
        </svg>
        <ArrowUp size={18} className="scroll-up-icon" />
      </button>

      <EnquiryModal
        open={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        initialVenueSlug={enquirySlug}
        initialEventType={enquiryEventType}
        onTrackEvent={trackSiteEvent}
      />

      <LegalModal mode={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}
