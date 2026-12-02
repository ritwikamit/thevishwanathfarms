"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  ChevronDown,
  ExternalLink,
  Star,
} from "lucide-react";
import EnquiryModal, { LegalModal } from "@/components/EnquiryModal";
import EstateMapSection from "@/components/EstateMapSection";
import {
  SiteDrawer,
  SiteFooter,
  SiteHeader,
  trackSiteEvent,
  VENUE_MAPS_URL,
  VENUE_PHONE_TEL,
  VENUE_WHATSAPP_URL,
} from "@/components/SiteChrome";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { CELEB_GUESTS, SHOWCASE_MEDIA } from "@/lib/photoCatalog";
import { slatCanvas, type SlatController, type SlatLayer } from "@/lib/slatCanvas";

const CF =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/";

const FILES = {
  herd: "hf_20261127_075332_3402758d-81b7-4c2f-a15e-4af2c1d39f3b.mp4",
  grow: "hf_20261127_075342_e4d5673d-dce5-4f3a-bbf6-b954479997e2.mp4",
  egrets: "hf_20261127_075346_035c9c3b-fa18-4c20-8e09-5b3ab8ae5c0b.mp4",
  acacia: "hf_20261127_075134_28bc20a4-7a98-45c6-8c50-9ab46dfa7187.png",
};

const imgUrl = (file: string, w = 2048) =>
  `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(
    CF + file
  )}&w=${w}&q=90`;

const HERO_REEL_MP4 =
  process.env.NEXT_PUBLIC_HERO_REEL_URL || "/assets/videos/hero-reel.mp4";

const HERO_REEL_URL =
  "https://www.instagram.com/reel/DV-3HQLiWc4/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==";

const GSAP_CORE_SRC = "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js";
const LENIS_SRC = "https://cdn.jsdelivr.net/npm/lenis@1.3.15/dist/lenis.min.js";
const GSAP_PLUGINS_SRC = [
  "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/CustomEase.min.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/SplitText.min.js",
];

const VENUE_ADDRESS =
  "The Vishwanath Farms, Bairiya Chakbairiya Road, Bairiya, Patna, Bihar 800007";

type VenueKey = "milestone" | "island" | "oasis" | "weddings" | "corporate";

interface VenueContent {
  key: VenueKey;
  tabLabel: string;
  eyebrow: string;
  title: string;
  copy: string;
  previewSrc: string;
  previewAlt: string;
  enquirySlug: string;
  enquiryEventType: string;
  facts: { label: string; value: string }[];
  note: string;
}

const VENUE_TABS: VenueContent[] = [
  {
    key: "milestone",
    tabLabel: "The Milestone",
    eyebrow: "16-Ft Glass Hall & Twin Lawns",
    title: "Sunlight by day, warm celebration light by night.",
    copy: "Arrive under our grand white portico into a pillar-free 15,000 sq ft glass hall opening directly onto manicured lawns.",
    previewSrc: SHOWCASE_MEDIA.frontGlassHall,
    previewAlt: "The Milestone 16-foot glass banquet hall architecture",
    enquirySlug: "the-milestone",
    enquiryEventType: "Wedding",
    facts: [
      { label: "Indoor Hall", value: "15,000 sq ft pillar-free" },
      { label: "Glass Walls", value: "16 ft glass · 25 ft ceiling" },
      { label: "Twin Lawns", value: "10,000 & 20,000 sq ft lawns" },
      { label: "Guest Comfort", value: "Veranda suites · 200-car parking" },
    ],
    note: "Walk the portico and glass hall at dusk to feel the space in person.",
  },
  {
    key: "island",
    tabLabel: "The Island",
    eyebrow: "Private Island Sanctuary",
    title: "Walk across calm water into complete privacy.",
    copy: "Surrounded by ~50,000 sq ft of serene lake water, The Island gives your family shaded gazebos, waterside decks, and peaceful suites away from traffic.",
    previewSrc: SHOWCASE_MEDIA.islandBridge,
    previewAlt: "Aerial view of the private bridge crossing calm water onto The Island",
    enquirySlug: "the-island",
    enquiryEventType: "Luxury Resort Stay & Gathering",
    facts: [
      { label: "Island Lawn", value: "20,000 sq ft private island" },
      { label: "Water Wrap", value: "~50,000 sq ft tranquil lake" },
      { label: "Entry Bridge", value: "Signature private island bridge" },
      { label: "Stay Suites", value: "Garden rooms confirmed on enquiry" },
    ],
    note: "Best visited at sunset when breeze cools the water and lights shimmer.",
  },
  {
    key: "oasis",
    tabLabel: "The Oasis",
    eyebrow: "Lakefront Domes & Orchards",
    title: "Still water and evening glow around every turn.",
    copy: "Anchoring our 15-acre estate, The Oasis blends glowing geodesic domes, stone fountains, orchard swings, and Plumeria trails.",
    previewSrc: SHOWCASE_MEDIA.goldenSunsetLake,
    previewAlt: "Golden sunset reflection over The Oasis lake surrounded by lush estate foliage",
    enquirySlug: "both",
    enquiryEventType: "Social Celebration",
    facts: [
      { label: "Estate Area", value: "15 acres lush green resort" },
      { label: "Lake Size", value: "~50,000 sq ft mirror water" },
      { label: "Ambience", value: "Domes · Swings · Stone fountains" },
      { label: "Availability", value: "Included in full-estate events" },
    ],
    note: "Come at golden hour to see how calm the water feels before evening lights rise.",
  },
  {
    key: "weddings",
    tabLabel: "Weddings",
    eyebrow: "Haldi · Sangeet · Varmala · Reception",
    title: "Every ritual unfolds unhurriedly in its own chapter.",
    copy: "Host morning haldi by garden fountains, sunset varmala on The Island, sangeet under golden arches, and dinner inside The Milestone glass hall.",
    previewSrc: SHOWCASE_MEDIA.decorVarmala,
    previewAlt: "Waterside evening varmala stage with steps framed by warm lights and florals",
    enquirySlug: "both",
    enquiryEventType: "Wedding",
    facts: [
      { label: "Day Rituals", value: "Orchard lawns & fountain court" },
      { label: "Varmala Stage", value: "Island amphitheatre & water steps" },
      { label: "Family Stay", value: "On-site suites · 200-car parking" },
      { label: "Planning", value: "Tailored honestly on WhatsApp" },
    ],
    note: "An enquiry starts a simple WhatsApp chat — never an automatic booking.",
  },
  {
    key: "corporate",
    tabLabel: "Corporate Events",
    eyebrow: "Retreats · Launches · Gala Nights",
    title: "Swap cramped hotel halls for resort tranquility.",
    copy: "Pair our 15,000 sq ft column-free glass hall with quiet lakeside conversations, green lawns, and relaxed hospitality just outside central Patna.",
    previewSrc: SHOWCASE_MEDIA.stoneFountain,
    previewAlt: "Tiered stone fountain courtyard before sunlit veranda resort suites",
    enquirySlug: "the-milestone",
    enquiryEventType: "Corporate Conference / Gala",
    facts: [
      { label: "Events", value: "Offsites, launches & leadership galas" },
      { label: "Hall Span", value: "15,000 sq ft pillar-free" },
      { label: "Ceiling Height", value: "25 ft clear AV & stage clearance" },
      { label: "Estate Tours", value: "Private daytime & evening visits" },
    ],
    note: "Message your preferred dates and headcount for a tailored corporate outline.",
  },
];

const ARCHITECTURE_SHOWCASE = [
  {
    src: SHOWCASE_MEDIA.frontPortico,
    alt: "Columned grand portico arrival with vintage car at The Vishwanath Farms",
    eyebrow: "01 · Arrival Portico",
    title: "A Warm Welcome",
    text: "Step out beneath tall columns with doorstep ease for elders — uncrowded, dignified, and calm from the very first moment.",
  },
  {
    src: SHOWCASE_MEDIA.frontGlassHall,
    alt: "Double-height 16-foot amber glass facade of The Milestone banquet hall",
    eyebrow: "02 · 16-Foot Glass Hall",
    title: "Open to Sky & Gardens",
    text: "Double-height reflective glass brings soft daylight and starlit trees indoors so nobody feels boxed inside.",
  },
  {
    src: SHOWCASE_MEDIA.frontSuites,
    alt: "Two-storey luxury guest suites overlooking open green resort lawns",
    eyebrow: "03 · Residential Suites",
    title: "Steps From Loved Ones",
    text: "Quiet veranda and balcony rooms overlook soft emerald lawns so parents and children can rest whenever they wish.",
  },
];

const ISLAND_MINI_VIEWS = [
  { src: SHOWCASE_MEDIA.oasisNightWalk, caption: "Twilight Lake Promenade" },
  { src: SHOWCASE_MEDIA.oasisTrees, caption: "Forested Island Shore" },
  { src: SHOWCASE_MEDIA.oasisPavilions, caption: "Oasis Domes & Mirror Water" },
  { src: SHOWCASE_MEDIA.cottagesTwilight, caption: "Garden Veranda Cottages" },
];

const FAQS = [
  {
    q: "How is it different from a typical banquet hall?",
    a: "You get 15 quiet green acres featuring a private island surrounded by ~50,000 sq ft of calm water, veranda suites, and a 16-foot glass hall.",
  },
  {
    q: "Where is it located and how easy is parking?",
    a: "On Bairiya Chakbairiya Road in Bairiya, Patna (800007), right off Patna–Gaya Road, with smooth portico drop-off and 200-car parking.",
  },
  {
    q: "Can we combine The Island and The Milestone?",
    a: "Yes — most families host daytime rituals by the fountains, sunset varmala on The Island, and dinner indoors at The Milestone.",
  },
  {
    q: "Are overnight rooms available for elders and family?",
    a: "Yes. Quiet lawn-facing suites and island-side rooms keep close relatives comfortable on site. Room counts are confirmed per date.",
  },
  {
    q: "How do pricing and bespoke decor work?",
    a: "Quotes depend on your dates, guest count, and spaces chosen. Tap Enquire anytime for clear, pressure-free guidance on WhatsApp.",
  },
  {
    q: "Can our family visit at sunset before deciding?",
    a: "Always welcome. Walk the Island bridge at golden hour first — sending an enquiry never locks a date.",
  },
];

function loadScriptSequential(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`) as HTMLScriptElement | null;
    if (existing) {
      if (existing.dataset.loaded === "1") {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error(`Failed: ${src}`)), {
        once: true,
      });
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.async = false;
    s.onload = () => {
      s.dataset.loaded = "1";
      resolve();
    };
    s.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(s);
  });
}

function makeLcg(seedInit: number) {
  let seed = seedInit;
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

declare global {
  interface Window {
    gsap: any;
    ScrollTrigger: any;
    CustomEase: any;
    SplitText: any;
    Lenis: any;
  }
}

export default function SavarraLanding({ mapsApiKey = "" }: { mapsApiKey?: string }) {
  const [loaderDone, setLoaderDone] = useState(false);
  const [soundOff, setSoundOff] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryPreset, setEnquiryPreset] = useState({
    slug: "the-milestone",
    eventType: "Wedding",
  });
  const [gmpQuotaReached, setGmpQuotaReached] = useState(false);
  const [activeTab, setActiveTab] = useState<VenueKey>("milestone");
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [legalModal, setLegalModal] = useState<"privacy" | "terms" | null>(null);
  const [heroVideoError, setHeroVideoError] = useState(false);

  const heroTrackRef = useRef<HTMLElement>(null);
  const heroBoxRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const navMenuRef = useRef<HTMLButtonElement>(null);
  const navPillRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const video = heroVideoRef.current;
    const box = heroBoxRef.current;
    if (!video || !box || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(box);
    return () => observer.disconnect();
  }, [heroVideoError]);

  const prologueRef = useRef<HTMLElement>(null);
  const prologueCanvasRef = useRef<HTMLCanvasElement>(null);
  const prologueQuoteRef = useRef<HTMLParagraphElement>(null);
  const prologueLabelRef = useRef<HTMLSpanElement>(null);
  const bandCanvasRef = useRef<HTMLCanvasElement>(null);

  const whyRef = useRef<HTMLElement>(null);
  const whyCanvasRef = useRef<HTMLCanvasElement>(null);
  const whyTitleBlockRef = useRef<HTMLDivElement>(null);
  const whyLabelRef = useRef<HTMLSpanElement>(null);
  const card1Ref = useRef<HTMLButtonElement>(null);
  const card2Ref = useRef<HTMLButtonElement>(null);
  const card3Ref = useRef<HTMLButtonElement>(null);

  const locationWrapRef = useRef<HTMLDivElement>(null);
  const footerBoxRef = useRef<HTMLElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const footerVideoRef = useRef<HTMLVideoElement>(null);
  const soundBtnRef = useRef<HTMLButtonElement>(null);
  const scrollTrailRef = useRef<SVGCircleElement>(null);
  const lenisRef = useRef<{
    scrollTo: (
      t: number | string,
      o?: { duration?: number; immediate?: boolean }
    ) => void;
  } | null>(null);

  const scrollToTopInstant = useCallback(() => {
    setMenuOpen(false);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  const scrollToTarget = (target: string | number) => {
    setMenuOpen(false);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.4 });
    } else if (target === 0 || target === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (typeof target === "string") {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openEnquiryModal = (slug?: string, evtType?: string) => {
    setMenuOpen(false);
    setEnquiryPreset({
      slug: slug || "the-milestone",
      eventType: evtType || "Wedding",
    });
    setEnquiryOpen(true);
    if (slug) {
      trackSiteEvent("venue_view", { venue_slug: slug });
    }
  };

  const handleCardSelect = (key: VenueKey) => {
    setActiveTab(key);
    const chosen = VENUE_TABS.find((t) => t.key === key);
    if (chosen) {
      setEnquiryPreset({
        slug: chosen.enquirySlug,
        eventType: chosen.enquiryEventType,
      });
      trackSiteEvent("venue_view", { venue_slug: chosen.enquirySlug });
    }
    scrollToTarget("#venues");
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setEnquiryOpen(false);
        setLegalModal(null);
      }
    };
    const onQuotaExceeded = () => setGmpQuotaReached(true);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("gmp-quota-exceeded", onQuotaExceeded);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("gmp-quota-exceeded", onQuotaExceeded);
    };
  }, []);

  useEffect(() => {
    const videos = [heroVideoRef.current, footerVideoRef.current].filter(
      Boolean
    ) as HTMLVideoElement[];
    videos.forEach((v) => {
      v.muted = true;
      v.play().catch(() => {});
    });
  }, []);

  const copyEstateAddress = useCallback(() => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(VENUE_ADDRESS).catch(() => {});
    }
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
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

  useEffect(() => {
    let cancelled = false;
    const controllers: SlatController[] = [];
    const cleanups: (() => void)[] = [];
    const mountTime = performance.now();

    const BP = 992;
    const isDesktop = window.innerWidth >= BP;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onResizeBp = () => {
      const nowDesktop = window.innerWidth >= BP;
      if (nowDesktop !== isDesktop) {
        window.location.reload();
      }
    };
    window.addEventListener("resize", onResizeBp);
    cleanups.push(() => window.removeEventListener("resize", onResizeBp));

    async function boot() {
      await Promise.all([
        loadScriptSequential(GSAP_CORE_SRC),
        loadScriptSequential(LENIS_SRC),
      ]);
      if (cancelled) return;

      await Promise.all(GSAP_PLUGINS_SRC.map((src) => loadScriptSequential(src)));
      if (cancelled) return;

      const gsap = window.gsap;
      const ScrollTrigger = window.ScrollTrigger;
      const CustomEase = window.CustomEase;
      const SplitText = window.SplitText;
      const Lenis = window.Lenis;

      gsap.registerPlugin(ScrollTrigger, CustomEase, SplitText);
      gsap.config({ nullTargetWarn: false });

      CustomEase.create("InOut", "0.76,0,0.24,1");
      CustomEase.create("Out", "0.25,1,0.5,1");
      CustomEase.create("In", "0.5,0,0.75,0");

      const durL = 1.2;
      const delayReveal = 0.2;

      let lenis: InstanceType<typeof Lenis> | null = null;
      if (!reducedMotion) {
        lenis = new Lenis({
          duration: 1.2,
          smoothWheel: true,
          touchMultiplier: 2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          infinite: false,
          autoRaf: false,
        });
        lenisRef.current = lenis;
        const tickerFn = (t: number) => {
          lenis.raf(t * 1000);
        };
        gsap.ticker.add(tickerFn);
        gsap.ticker.lagSmoothing(0);
        lenis.on("scroll", ScrollTrigger.update);
        cleanups.push(() => {
          lenisRef.current = null;
          gsap.ticker.remove(tickerFn);
          lenis?.destroy();
        });
      }

      if (window.location.hash === "#location") {
        setTimeout(() => {
          if (lenis) {
            lenis.scrollTo("#location", { duration: 1.1 });
          } else {
            document.getElementById("location")?.scrollIntoView({ behavior: "smooth" });
          }
        }, 120);
      } else {
        if (lenis) {
          lenis.scrollTo(0, { immediate: true });
        }
        window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      }

      const onAnchorClick = (e: MouseEvent) => {
        const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as
          | HTMLAnchorElement
          | null;
        if (!anchor) return;
        const href = anchor.getAttribute("href");
        if (!href || !href.startsWith("#")) return;
        e.preventDefault();
        const target = href === "#top" ? 0 : href;
        if (lenis) {
          lenis.scrollTo(target, { duration: 1.5 });
        } else if (target === 0) {
          window.scrollTo({ top: 0 });
        } else {
          document.querySelector(target)?.scrollIntoView();
        }
      };
      document.addEventListener("click", onAnchorClick);
      cleanups.push(() => document.removeEventListener("click", onAnchorClick));

      await Promise.all([
        document.fonts.load("700 100px Syncopate"),
        document.fonts.load('600 40px "Cormorant Garamond"'),
        document.fonts.load('20px "Krona One"'),
      ]);
      if (cancelled) return;

      // Fast, graceful brand reveal without delaying visitor access
      const elapsed = performance.now() - mountTime;
      const remaining = Math.max(0, 650 - elapsed);
      if (remaining > 0) {
        await new Promise((res) => setTimeout(res, remaining));
      }
      if (cancelled) return;
      setLoaderDone(true);

      /* --------------------------------------------------------
         1. initHeroMotion (Scroll-driven Hero Shrink + Video Dolly)
         -------------------------------------------------------- */
      function initHeroMotion() {
        if (reducedMotion) return;
        if (heroContentRef.current) {
          gsap.from(Array.from(heroContentRef.current.children), {
            y: 16,
            duration: 0.75,
            stagger: 0.06,
            ease: "Out",
          });
        }

        if (isDesktop && heroTrackRef.current && heroBoxRef.current) {
          const heroTl = gsap.timeline({
            scrollTrigger: {
              trigger: heroTrackRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });

          heroTl.to(
            heroBoxRef.current,
            {
              scale: 0.84,
              yPercent: -5,
              ease: "none",
            },
            0
          );

          if (heroVideoRef.current) {
            heroTl.fromTo(
              heroVideoRef.current,
              { scale: 1 },
              { scale: 1.14, ease: "none" },
              0
            );
          }

          if (heroContentRef.current) {
            heroTl.to(
              heroContentRef.current,
              {
                y: -48,
                opacity: 0.18,
                ease: "none",
              },
              0
            );
          }
        }
      }

      /* --------------------------------------------------------
         2. initScenes (Prologue Slat Layers using Real Photos + Band Strip)
         -------------------------------------------------------- */
      function initScenes() {
        const prologueEl = prologueRef.current;
        const prologueCanvas = prologueCanvasRef.current;
        const soundBtn = soundBtnRef.current;

        const darkTriggers = [
          heroBoxRef.current,
          prologueEl,
          document.getElementById("architecture"),
          document.getElementById("celebs"),
          footerBoxRef.current,
        ].filter(Boolean) as HTMLElement[];

        if (soundBtn) {
          darkTriggers.forEach((trg) => {
            ScrollTrigger.create({
              trigger: trg,
              start: "top 95%",
              end: "bottom 95%",
              onEnter: () => soundBtn.classList.add("is-dark-bg"),
              onLeave: () => soundBtn.classList.remove("is-dark-bg"),
              onEnterBack: () => soundBtn.classList.add("is-dark-bg"),
              onLeaveBack: () => soundBtn.classList.remove("is-dark-bg"),
            });
          });
        }

        if (prologueEl && prologueCanvas) {
          const leftAcacia: SlatLayer = {
            type: "video",
            src: CF + FILES.grow,
            loop: false,
            cut: 0.01,
            config: isDesktop
              ? {
                  x: "-8%",
                  y: "8%",
                  width: "36%",
                  height: "90%",
                  blackPoint: 200,
                  whitePoint: 25,
                  xSquares: 125,
                  ySquares: 150,
                }
              : {
                  x: "-22%",
                  y: "52%",
                  width: "70%",
                  height: "48%",
                  blackPoint: 200,
                  whitePoint: 25,
                  xSquares: 125,
                  ySquares: 150,
                },
          };

          const rightAcacia: SlatLayer = {
            type: "video",
            src: CF + FILES.grow,
            loop: false,
            flipX: true,
            cut: 0.01,
            config: isDesktop
              ? {
                  x: "62%",
                  y: "40%",
                  width: "24%",
                  height: "58%",
                  blackPoint: 200,
                  whitePoint: 25,
                  xSquares: 125,
                  ySquares: 150,
                }
              : {
                  x: "52%",
                  y: "64%",
                  width: "52%",
                  height: "36%",
                  blackPoint: 200,
                  whitePoint: 25,
                  xSquares: 125,
                  ySquares: 150,
                },
          };

          const prologueHerd: SlatLayer = {
            type: "video",
            src: CF + FILES.herd,
            loop: true,
            cut: 0.01,
            config: isDesktop
              ? {
                  x: "8%",
                  y: "52%",
                  width: "50%",
                  height: "38%",
                  blackPoint: 200,
                  whitePoint: 25,
                  xSquares: 200,
                  ySquares: 120,
                }
              : {
                  x: "-4%",
                  y: "72%",
                  width: "92%",
                  height: "26%",
                  blackPoint: 200,
                  whitePoint: 25,
                  xSquares: 200,
                  ySquares: 120,
                },
          };

          const prologueEgrets: SlatLayer = {
            type: "video",
            src: CF + FILES.egrets,
            loop: true,
            cut: 0.01,
            config: isDesktop
              ? {
                  x: reducedMotion ? "38%" : "-20%",
                  y: "39%",
                  width: "20%",
                  height: "20vw",
                  blackPoint: 255,
                  whitePoint: 0,
                  xSquares: 140,
                  ySquares: 140,
                }
              : {
                  x: reducedMotion ? "25%" : "-50%",
                  y: "40%",
                  width: "50%",
                  height: "50vw",
                  blackPoint: 255,
                  whitePoint: 0,
                  xSquares: 140,
                  ySquares: 140,
                },
          };

          controllers.push(
            slatCanvas(
              prologueCanvas,
              [leftAcacia, rightAcacia, prologueHerd, prologueEgrets],
              {
                bg: "#0b281b",
                bgOpacity: 0,
                fill: "#faf7ef",
              }
            )
          );

          if (!reducedMotion) {
            const pEgretTl = gsap.timeline({
              repeat: -1,
              repeatDelay: 2,
              paused: true,
            });
            pEgretTl.to(prologueEgrets.config, {
              x: "100%",
              duration: isDesktop ? 7 : 5,
              ease: "none",
            });

            ScrollTrigger.create({
              trigger: prologueEl,
              start: "top bottom",
              end: "bottom top",
              onEnter: () => pEgretTl.play(),
              onLeave: () => pEgretTl.pause(),
              onEnterBack: () => pEgretTl.play(),
              onLeaveBack: () => pEgretTl.pause(),
            });
          }
        }

        const bandCanvas = bandCanvasRef.current;
        if (bandCanvas) {
          const bw = 600;
          const bh = 200;
          const bandTex = document.createElement("canvas");
          bandTex.width = bw;
          bandTex.height = bh;
          const bctx = bandTex.getContext("2d")!;
          const rand = makeLcg(11);

          for (let i = 0; i < bw; i++) {
            const lift =
              0.5 + 0.3 * Math.sin((i / bw) * 2.2 * Math.PI + 1.3) + rand() * 0.12;
            const h = Math.max(0.02, Math.min(0.95, 0.6 - lift * 0.4));
            const grad = bctx.createLinearGradient(0, 0, 0, bh);
            grad.addColorStop(0, "rgb(4,4,4)");
            grad.addColorStop(h, "rgb(60,60,60)");
            grad.addColorStop(1, "rgb(255,255,255)");
            bctx.fillStyle = grad;
            bctx.fillRect(i, 0, 1, bh);
          }

          controllers.push(
            slatCanvas(
              bandCanvas,
              [
                {
                  type: "canvas",
                  el: bandTex,
                  cut: 0.035,
                  config: {
                    xSquares: 150,
                    ySquares: 40,
                    blackPoint: 255,
                    whitePoint: 0,
                  },
                },
              ],
              {
                bg: "#0b281b",
                bgOpacity: 0,
                fill: "#faf7ef",
              }
            )
          );
        }
      }

      /* --------------------------------------------------------
         3. initWhy (Forest slats on Ivory + Real-Photo Flying Cards)
         -------------------------------------------------------- */
      function initWhy() {
        const whyEl = whyRef.current;
        const whyCanvas = whyCanvasRef.current;
        const titleBlock = whyTitleBlockRef.current;
        const cards = [card1Ref.current, card2Ref.current, card3Ref.current].filter(
          Boolean
        ) as HTMLButtonElement[];

        if (!whyEl || !whyCanvas) return;

        const designRectToPct = ([dx, dy, dw, dh]: [number, number, number, number]) => {
          const vw = whyCanvas.clientWidth || window.innerWidth;
          const vh = whyCanvas.clientHeight || window.innerHeight;
          const u = Math.min(vw / 1440, vh / 900);
          const ox = (vw - 1440 * u) / 2;
          const oy = (vh - 900 * u) / 2;
          return {
            x: ((ox + dx * u) / vw) * 100 + "%",
            y: ((oy + dy * u) / vh) * 100 + "%",
            width: ((dw * u) / vw) * 100 + "%",
            height: ((dh * u) / vh) * 100 + "%",
          };
        };

        const egretDesign: [number, number, number, number] = [130, 102, 317, 316];
        const topTreeDesign: [number, number, number, number] = [1110, 35, 300, 452];
        const botTreeDesign: [number, number, number, number] = [15, 560, 200, 301];

        const egretRect = isDesktop
          ? designRectToPct(egretDesign)
          : { x: "52%", y: "0%", width: "46%", height: "18%" };
        const topTreeRect = isDesktop
          ? designRectToPct(topTreeDesign)
          : { x: "62%", y: "1%", width: "34%", height: "13%" };
        const botTreeRect = isDesktop
          ? designRectToPct(botTreeDesign)
          : { x: "2%", y: "86%", width: "30%", height: "12%" };

        const whyEgrets: SlatLayer = {
          type: "video",
          src: CF + FILES.egrets,
          loop: true,
          cut: 0.01,
          config: {
            ...egretRect,
            xSquares: 140,
            ySquares: 140,
            blackPoint: reducedMotion ? 200 : 256,
            whitePoint: reducedMotion ? 55 : 255,
          },
        };

        const whyTopTree: SlatLayer = {
          type: "image",
          src: imgUrl(FILES.acacia),
          flipX: true,
          cut: 0.035,
          config: {
            ...topTreeRect,
            gamma: 0.6,
            xSquares: 170,
            ySquares: 150,
            blackPoint: reducedMotion ? 30 : 256,
            whitePoint: reducedMotion ? 235 : 255,
          },
        };

        const whyBotTree: SlatLayer = {
          type: "image",
          src: imgUrl(FILES.acacia),
          cut: 0.035,
          config: {
            ...botTreeRect,
            gamma: 0.6,
            xSquares: 170,
            ySquares: 150,
            blackPoint: reducedMotion ? 30 : 256,
            whitePoint: reducedMotion ? 235 : 255,
          },
        };

        controllers.push(
          slatCanvas(whyCanvas, [whyTopTree, whyBotTree, whyEgrets], {
            bg: "#faf7ef",
            bgOpacity: 0,
            fill: "#0b281b",
          })
        );

        let egretFlightTl: any = null;

        const buildEgretFlight = () => {
          if (reducedMotion || !isDesktop) return;
          const r = designRectToPct(egretDesign);
          const startX = -parseFloat(r.width) + "%";
          whyEgrets.config.y = r.y;
          whyEgrets.config.width = r.width;
          whyEgrets.config.height = r.height;
          if (egretFlightTl) egretFlightTl.kill();
          egretFlightTl = gsap.timeline({
            repeat: -1,
            repeatDelay: 2,
            paused: true,
          });
          egretFlightTl.fromTo(
            whyEgrets.config,
            { x: startX },
            { x: "100%", duration: 7, ease: "none" }
          );
          if (ScrollTrigger.isInViewport(whyEl)) {
            egretFlightTl.play();
          }
        };

        if (isDesktop) {
          const onWhyResize = () => {
            const tr = designRectToPct(topTreeDesign);
            const br = designRectToPct(botTreeDesign);
            Object.assign(whyTopTree.config, tr);
            Object.assign(whyBotTree.config, br);
            buildEgretFlight();
          };
          window.addEventListener("resize", onWhyResize);
          cleanups.push(() => window.removeEventListener("resize", onWhyResize));
        }

        if (reducedMotion) return;

        if (isDesktop) {
          if (titleBlock) {
            gsap.fromTo(
              titleBlock,
              { scale: 0 },
              {
                scale: 1,
                ease: "InOut",
                scrollTrigger: {
                  trigger: whyEl,
                  start: "top 70%",
                  end: "top -40%",
                  scrub: true,
                },
              }
            );
          }

          const drawTl = gsap.timeline({
            scrollTrigger: {
              trigger: whyEl,
              start: "top 80%",
              end: "top -60%",
              scrub: true,
            },
          });
          drawTl
            .to(
              whyEgrets.config,
              { blackPoint: 200, whitePoint: 55, ease: "none" },
              0
            )
            .to(
              [whyTopTree.config, whyBotTree.config],
              { blackPoint: 30, whitePoint: 235, ease: "none" },
              0
            );

          buildEgretFlight();
          ScrollTrigger.create({
            trigger: whyEl,
            start: "top bottom",
            end: "bottom top",
            onEnter: () => egretFlightTl?.play(),
            onLeave: () => egretFlightTl?.pause(),
            onEnterBack: () => egretFlightTl?.play(),
            onLeaveBack: () => egretFlightTl?.pause(),
          });

          const rand = makeLcg(3);
          const cardsTl = gsap.timeline({
            scrollTrigger: {
              trigger: whyEl,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
            },
          });

          cards.forEach((card, i) => {
            const rx = (10 * rand() + 20) * (rand() < 0.5 ? -1 : 1);
            const ry = 5 * (rand() < 0.5 ? -1 : 1);
            const rrot = (5 * rand() + 5) * (rand() < 0.5 ? -1 : 1);
            const cardLeft = card.getBoundingClientRect().left;
            const fromX = window.innerWidth - cardLeft + 40;
            const fromYPercent = ry + 75 + (i % 2 === 0 ? 15 : -15);

            cardsTl.fromTo(
              card,
              {
                x: fromX,
                xPercent: rx,
                yPercent: fromYPercent,
                rotation: rrot,
              },
              {
                x: 0,
                xPercent: 0,
                yPercent: 0,
                rotation: 0,
                ease: "Out",
                duration: 1,
              },
              i * 0.45
            );
          });
          cardsTl.to({}, { duration: 0.35 });
        } else {
          gsap.to(whyEgrets.config, {
            blackPoint: 200,
            whitePoint: 55,
            duration: 1.4,
            ease: "Out",
            scrollTrigger: {
              trigger: whyEl,
              start: "top 85%",
              once: true,
            },
          });
          gsap.to([whyTopTree.config, whyBotTree.config], {
            blackPoint: 30,
            whitePoint: 235,
            duration: 1.4,
            ease: "Out",
            scrollTrigger: {
              trigger: whyEl,
              start: "top 85%",
              once: true,
            },
          });

          cards.forEach((card) => {
            gsap.from(card, {
              scale: 0,
              rotateY: -90,
              rotation: -25,
              duration: durL,
              delay: delayReveal,
              ease: "Out",
              transformPerspective: 1000,
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                toggleActions: "play none none reset",
              },
            });
          });
        }
      }

      /* --------------------------------------------------------
         4. initText
         -------------------------------------------------------- */
      function initText() {
        if (reducedMotion) return;

        const quoteEl = prologueQuoteRef.current;
        if (quoteEl) {
          const split = new SplitText(quoteEl, { type: "chars,words" });
          gsap.from(split.chars, {
            opacity: 0.1,
            stagger: 0.1,
            ease: "Out",
            scrollTrigger: {
              trigger: quoteEl,
              start: "top 75%",
              end: "bottom 60%",
              scrub: true,
            },
          });
        }

        const wordPopEls = [prologueLabelRef.current, whyLabelRef.current].filter(
          Boolean
        ) as HTMLElement[];

        wordPopEls.forEach((el) => {
          const split = new SplitText(el, { type: "words" });
          gsap.from(split.words, {
            scale: 0,
            opacity: 0,
            yPercent: gsap.utils.wrap([-150, 75, -75, 150]),
            duration: durL,
            stagger: { each: 0.025, from: "random" },
            ease: "Out",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              once: true,
            },
          });
        });
      }

      /* --------------------------------------------------------
         5. initMagnetic
         -------------------------------------------------------- */
      function initMagnetic() {
        if (
          reducedMotion ||
          !window.matchMedia("(hover: hover) and (pointer: fine)").matches
        ) {
          return;
        }
        const targets = [navMenuRef.current, navPillRef.current].filter(
          Boolean
        ) as HTMLElement[];

        targets.forEach((el) => {
          const onMove = (e: MouseEvent) => {
            const rect = el.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const ox = e.clientX - cx;
            const oy = e.clientY - cy;
            const dx = ox / (rect.width / 2 || 1);

            gsap.to(el, {
              x: ox * 0.35,
              y: oy * 0.35,
              rotation: dx * 4,
              duration: 0.6,
              ease: "power3.out",
            });
          };

          const onLeave = () => {
            gsap.to(el, {
              x: 0,
              y: 0,
              rotation: 0,
              duration: 1.2,
              ease: "elastic.out(1, 0.3)",
            });
          };

          el.addEventListener("mousemove", onMove);
          el.addEventListener("mouseleave", onLeave);
          cleanups.push(() => {
            el.removeEventListener("mousemove", onMove);
            el.removeEventListener("mouseleave", onLeave);
          });
        });
      }

      initHeroMotion();
      initScenes();
      initWhy();
      initText();
      initMagnetic();

      if (!reducedMotion) {
        const editorialSections = document.querySelectorAll<HTMLElement>(".editorial-section");
        editorialSections.forEach((sec) => {
          const targets = sec.querySelectorAll<HTMLElement>(
            ".editorial-eyebrow, .editorial-h2, .editorial-lead, .showcase-card, .celeb-card, .venue-panel, .faq-item, .contact-card"
          );
          if (targets.length > 0) {
            gsap.from(targets, {
              y: 26,
              opacity: 0,
              duration: 0.85,
              stagger: 0.07,
              ease: "Out",
              scrollTrigger: {
                trigger: sec,
                start: "top 84%",
                once: true,
              },
            });
          }
        });
      }

      ScrollTrigger.refresh();
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }

    boot().catch(() => {
      setLoaderDone(true);
    });

    return () => {
      cancelled = true;
      for (const ctrl of controllers) {
        ctrl.destroy();
      }
      for (const fn of cleanups) {
        fn();
      }
      if (window.ScrollTrigger) {
        window.ScrollTrigger.getAll().forEach((st: { kill: () => void }) => st.kill());
      }
    };
  }, []);

  const currentVenue = VENUE_TABS.find((t) => t.key === activeTab) || VENUE_TABS[0];

  return (
    <>
      {gmpQuotaReached && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{" "}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{" "}
            for instructions to update your account.
          </span>
        </div>
      )}

      <a href="#location" className="skip-link">
        Skip to location map
      </a>

      {/* Loading Page (>= 2s hold, big centered logo + animated Loading...) */}
      <div
        className={`loader-overlay${loaderDone ? " is-done" : ""}`}
        role="status"
        aria-live="polite"
        aria-hidden={loaderDone}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/images/vishwanath-logo.png"
          alt="The Vishwanath Farms"
          className="loader-logo-img"
        />
        <div className="loader-text">
          <span>Loading</span>
          <span className="loader-dots" aria-hidden="true">
            <span className="loader-dot">.</span>
            <span className="loader-dot">.</span>
            <span className="loader-dot">.</span>
          </span>
        </div>
      </div>

      {/* Left Slide-In Navigation Drawer */}
      <SiteDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onOpenEnquiry={() => openEnquiryModal()}
        onLocationNavigate={() => scrollToTarget("#location")}
        onHomeNavigate={scrollToTopInstant}
      />

      <EnquiryModal
        open={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        initialVenueSlug={enquiryPreset.slug}
        initialEventType={enquiryPreset.eventType}
        onTrackEvent={trackSiteEvent}
      />

      <LegalModal mode={legalModal} onClose={() => setLegalModal(null)} />

      <main>
        {/* Section 1 — Sticky Scroll-Driven Header & Hero Video Box (Edgy Rectangular Frame) */}
        <section id="top" className="hero-scroll-track" ref={heroTrackRef} aria-label="Header and Hero">
          <div className="hero-outer-frame">
            <div className="hero-edgy-box" ref={heroBoxRef}>
              {!heroVideoError && (
                <video
                  ref={heroVideoRef}
                  className="bg-video-layer"
                  src={HERO_REEL_MP4}
                  poster="/assets/images/hero-poster.jpg"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  onCanPlay={(e) => {
                    e.currentTarget.play().catch(() => {});
                  }}
                  onError={() => setHeroVideoError(true)}
                />
              )}
              <div className="hero-video-fade" aria-hidden="true" />

              {/* Centered Header with Transparent Logo */}
              <SiteHeader
                onOpenMenu={() => setMenuOpen(true)}
                onOpenEnquiry={() => openEnquiryModal()}
                onHomeNavigate={scrollToTopInstant}
                navMenuRef={navMenuRef}
                navPillRef={navPillRef}
              />

              <div className="hero-content-wrap" ref={heroContentRef}>
                <p className="hero-eyebrow lbl">
                  15-Acre Luxury Island Resort · Bairiya, Patna
                </p>

                <Link
                  href="/review"
                  className="hero-rating-row"
                  aria-label="4.6 out of 5 rated on Google across more than 1,000 reviews"
                  style={{ textDecoration: "none" }}
                >
                  <span className="hero-rating-stars" aria-hidden="true">
                    <Star size={14} fill="#e2cb7f" stroke="#e2cb7f" />
                    <Star size={14} fill="#e2cb7f" stroke="#e2cb7f" />
                    <Star size={14} fill="#e2cb7f" stroke="#e2cb7f" />
                    <Star size={14} fill="#e2cb7f" stroke="#e2cb7f" />
                    <Star size={14} fill="#e2cb7f" stroke="#e2cb7f" />
                  </span>
                  <span className="lbl" style={{ fontSize: 11, color: "#faf7ef" }}>
                    4.6 Rated on Google · 1,000+ Reviews
                  </span>
                </Link>

                <h1 className="hero-headline">
                  Where celebration slows into island calm.
                </h1>
                <p className="hero-subcopy">
                  Cross our private bridge onto Bihar&apos;s tranquil island resort — 15
                  green acres of calm water, 16-ft glass halls, and suites built for
                  unhurried family memories.
                </p>

                <div className="hero-ctas">
                  <Link href="/ambience" className="btn-primary btn-gold">
                    Explore the Island <ArrowRight size={15} />
                  </Link>
                  <Link href="/about" className="btn-outline-light">
                    Resort Architecture <ArrowRight size={15} />
                  </Link>
                  <button
                    type="button"
                    className="btn-outline-light"
                    onClick={() => openEnquiryModal()}
                  >
                    Plan a visit
                  </button>
                </div>

                <div className="hero-facts">
                  <Link href="/about" className="hero-fact hero-fact-btn">
                    <span className="hero-fact-title lbl">
                      About &amp; Architecture <ArrowRight size={12} />
                    </span>
                    <span className="hero-fact-sub lbl">16-ft glass hall &amp; portico</span>
                  </Link>
                  <Link href="/ambience" className="hero-fact hero-fact-btn">
                    <span className="hero-fact-title lbl">
                      The Island Ambience <ArrowRight size={12} />
                    </span>
                    <span className="hero-fact-sub lbl">Private island · 50,000 sq ft lake</span>
                  </Link>
                  <Link href="/decorations" className="hero-fact hero-fact-btn">
                    <span className="hero-fact-title lbl">
                      Celebration Decor <ArrowRight size={12} />
                    </span>
                    <span className="hero-fact-sub lbl">Waterside varmala &amp; styling</span>
                  </Link>
                </div>

                {heroVideoError && (
                  <a
                    href={HERO_REEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-reel-fallback"
                  >
                    Watch Hero Film on Instagram <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Section 2 — About / Prologue (WebGL Slat Scene + Scroll Highlight) */}
        <section id="prologue" className="prologue" ref={prologueRef}>
          <canvas
            className="prologue-canvas"
            ref={prologueCanvasRef}
            aria-hidden="true"
          />

          <p className="prologue-quote" ref={prologueQuoteRef}>
            ACROSS A QUIET WATER BRIDGE, BENEATH GOLDEN EVENING TREES — A PLACE WHERE
            ELDERS BREATHE EASY, CHILDREN RUN FREE, AND MEMORIES STAY SOFT FOREVER
          </p>

          <span
            className="prologue-label dots-label lbl"
            ref={prologueLabelRef}
          >
            THE ISLAND AMBIENCE
          </span>
        </section>

        {/* Slat band transition strip */}
        <div className="band-strip" aria-hidden="true">
          <canvas ref={bandCanvasRef} />
        </div>

        {/* Section 3 — Two Settings (Pinned WebGL + Real-Photo Flying Cards Choreography) */}
        <section id="why" className="why" ref={whyRef}>
          <div className="why-sticky">
            <canvas
              className="why-canvas"
              ref={whyCanvasRef}
              aria-hidden="true"
            />

            <div className="why-frame">
              <div className="why-title-block" ref={whyTitleBlockRef}>
                <span className="why-label dots-label lbl" ref={whyLabelRef}>
                  LUXURY RESORT SETTINGS
                </span>
                <h2 className="why-heading">
                  <span className="why-heading-line">FEEL THE</span>
                  <span className="why-indent">ISLAND</span>
                </h2>
              </div>

              <button
                type="button"
                className="card card-1"
                ref={card1Ref}
                aria-label="Explore The Milestone glass banquet hall and entrance portico"
                style={{ backgroundImage: `url("${SHOWCASE_MEDIA.frontPortico}")` }}
                onClick={() => handleCardSelect("milestone")}
              >
                <span className="card-caption">
                  <span className="card-caption-title">The Milestone</span>
                  <span className="card-caption-sub">Grand Portico &amp; Glass Hall</span>
                </span>
                <span className="card-arrow" aria-hidden="true" />
              </button>

              <button
                type="button"
                className="card card-2"
                ref={card2Ref}
                aria-label="Explore The Island private waterside sanctuary"
                style={{ backgroundImage: `url("${SHOWCASE_MEDIA.islandBridge}")` }}
                onClick={() => handleCardSelect("island")}
              >
                <span className="card-caption">
                  <span className="card-caption-title">The Island</span>
                  <span className="card-caption-sub">Private Waterside Bridge</span>
                </span>
                <span className="card-arrow" aria-hidden="true" />
              </button>

              <button
                type="button"
                className="card card-3"
                ref={card3Ref}
                aria-label="Explore resort balcony suites and celebrations"
                style={{ backgroundImage: `url("${SHOWCASE_MEDIA.frontSuites}")` }}
                onClick={() => handleCardSelect("weddings")}
              >
                <span className="card-caption">
                  <span className="card-caption-title">Resort Suites</span>
                  <span className="card-caption-sub">Lawn Villas &amp; Celebrations</span>
                </span>
                <span className="card-arrow" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* Section 4 — Front Architecture & Private Island Sanctuary Showcase */}
        <section id="architecture" className="editorial-section">
          <div className="editorial-inner">
            <div className="sxo-trust-strip" aria-label="Estate highlights">
              <div className="sxo-trust-item">
                <span className="sxo-trust-val">15 Acres</span>
                <span className="sxo-trust-lbl">Private Resort Estate</span>
              </div>
              <div className="sxo-trust-item">
                <span className="sxo-trust-val">50,000 sq ft</span>
                <span className="sxo-trust-lbl">Calm Island Lake</span>
              </div>
              <div className="sxo-trust-item">
                <span className="sxo-trust-val">16-Ft Glass</span>
                <span className="sxo-trust-lbl">Pillar-Free Milestone Hall</span>
              </div>
              <div className="sxo-trust-item">
                <span className="sxo-trust-val">4.6 ★ Google</span>
                <span className="sxo-trust-lbl">1,000+ Family Reviews</span>
              </div>
            </div>

            <p className="editorial-eyebrow">
              Front Architecture &amp; Soul of the Estate
            </p>
            <h2 className="editorial-h2">
              Built so nobody feels rushed, crowded, or far apart.
            </h2>
            <p className="editorial-lead">
              Quiet verandas for elders, starlight through 16-ft glass, and emerald
              lawns leading straight to calm water.
            </p>

            <div className="showcase-arch-grid">
              {ARCHITECTURE_SHOWCASE.map((item) => (
                <article key={item.title} className="showcase-card">
                  <div className="showcase-card-media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="showcase-card-body">
                    <span className="editorial-eyebrow" style={{ marginBottom: 4 }}>
                      {item.eyebrow}
                    </span>
                    <h3 className="showcase-card-title">{item.title}</h3>
                    <p className="showcase-card-text">{item.text}</p>
                  </div>
                </article>
              ))}
            </div>

            <div style={{ marginTop: 28, display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link href="/about" className="btn-outline-light">
                Read Our Story &amp; Architecture <ArrowRight size={15} />
              </Link>
            </div>

            <div id="island-sanctuary" className="island-sanctuary-split">
              <div className="island-hero-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SHOWCASE_MEDIA.islandBridge}
                  alt="Aerial view of The Island bridge spanning calm lake water at The Vishwanath Farms"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div>
                <p className="editorial-eyebrow">
                  Private Island Sanctuary
                </p>
                <h2 className="editorial-h2">
                  Cross the water bridge and watch the world grow quiet.
                </h2>
                <p className="editorial-lead" style={{ marginBottom: 0 }}>
                  Set inside ~50,000 sq ft of still mirror water, The Island slows every
                  heartbeat — woodland shade, glowing domes, and veranda suites built for
                  unhurried conversation.
                </p>

                <div className="island-mosaic-strip">
                  {ISLAND_MINI_VIEWS.map((view) => (
                    <div key={view.caption} className="island-mini-card">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={view.src}
                        alt={view.caption}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                      />
                      <span className="island-mini-caption">{view.caption}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                  <Link href="/ambience" className="btn-primary btn-gold">
                    Explore Island Ambience <ArrowRight size={15} />
                  </Link>
                  <button
                    type="button"
                    className="btn-outline-light"
                    onClick={() =>
                      openEnquiryModal("the-island", "Luxury Resort Stay & Gathering")
                    }
                  >
                    Enquire for The Island
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5 — Venues, Occasions & FAQs */}
        <section id="venues" className="editorial-section editorial-section--stage">
          <div className="editorial-inner">
            <p className="editorial-eyebrow">
              Spaces &amp; Atmosphere
            </p>
            <h2 className="editorial-h2">
              Find the setting that feels like your family.
            </h2>
            <p className="editorial-lead">
              Select a space or occasion below to see photos, capacities, and honest estate facts.
            </p>

            <div className="tab-row" role="tablist" aria-label="Venue settings and occasions">
              {VENUE_TABS.map((tab) => {
                const selected = tab.key === activeTab;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`tab-btn${selected ? " is-active" : ""}`}
                    onClick={() => {
                      setActiveTab(tab.key);
                      trackSiteEvent("gallery_filter", { category: tab.key });
                    }}
                  >
                    {tab.tabLabel}
                  </button>
                );
              })}
            </div>

            <div className="venue-panel" role="tabpanel">
              <div>
                <p className="editorial-eyebrow">{currentVenue.eyebrow}</p>
                <h3 className="venue-panel-title">{currentVenue.title}</h3>
                <p className="venue-panel-copy">{currentVenue.copy}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() =>
                      openEnquiryModal(
                        currentVenue.enquirySlug,
                        currentVenue.enquiryEventType
                      )
                    }
                  >
                    Ask about {currentVenue.tabLabel} <ArrowRight size={15} />
                  </button>
                  <Link href="/decorations" className="btn-outline-dark">
                    See Celebration Decor <ArrowRight size={15} />
                  </Link>
                </div>
              </div>

              <div>
                <div className="venue-panel-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={currentVenue.previewSrc}
                    alt={currentVenue.previewAlt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="fact-strip">
                  {currentVenue.facts.map((fact) => (
                    <div key={fact.label} className="fact-item">
                      <span className="fact-item-label">{fact.label}</span>
                      <span className="fact-item-val">{fact.value}</span>
                    </div>
                  ))}
                </div>
                <p style={{ fontSize: 13, lineHeight: 1.5, opacity: 0.78, margin: 0 }}>
                  {currentVenue.note}
                </p>
              </div>
            </div>

            <div style={{ marginTop: 64 }}>
              <p className="editorial-eyebrow">Quick Answers</p>
              <div className="faq-grid">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <article
                      key={item.q}
                      className={`faq-item${isOpen ? " is-open" : ""}`}
                    >
                      <button
                        type="button"
                        className="faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      >
                        <h3 className="faq-q">{item.q}</h3>
                        <ChevronDown size={18} className="faq-chevron" />
                      </button>
                      {isOpen && <p className="faq-a">{item.a}</p>}
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Section 6 — Celebrity Guests & Notable Arrivals */}
        <section id="celebs" className="editorial-section">
          <div className="editorial-inner">
            <p className="editorial-eyebrow">
              Notable Arrivals · Celebrity Guests
            </p>
            <h2 className="editorial-h2">
              Trusted by renowned artists &amp; welcoming families.
            </h2>
            <p className="editorial-lead">
              Chosen for quiet island privacy, garden suites, and natural twilight beauty across 1,000+ celebrated stays and events.
            </p>

            <div className="celebs-grid">
              {CELEB_GUESTS.map((guest) => (
                <article key={guest.name} className="celeb-card">
                  <div className="celeb-photos-pair">
                    {guest.photos.map((photo) => (
                      <div key={photo.src} className="celeb-photo-frame">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={photo.src}
                          alt={photo.caption}
                          loading="lazy"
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
                    <h3 className="showcase-card-title" style={{ marginBottom: 8 }}>
                      {guest.name}
                    </h3>
                    <p className="showcase-card-text">{guest.visitNote}</p>
                  </div>
                </article>
              ))}
            </div>

            <div style={{ marginTop: 32, display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link href="/celebs" className="btn-primary btn-gold">
                Visit Celebrity Guests Page <ArrowRight size={15} />
              </Link>
              <Link href="/review" className="btn-outline-light">
                Share a Review (4.6 ★ Google) <ArrowRight size={15} />
              </Link>
              <Link href="/gallery" className="btn-outline-light">
                Browse 51-Photo Gallery
              </Link>
            </div>
          </div>
        </section>

        {/* Section 7 — Estate Location & Interactive Google Map */}
        <div ref={locationWrapRef}>
          <EstateMapSection
            apiKey={mapsApiKey}
            venueAddress={VENUE_ADDRESS}
            mapsDirectionsUrl={VENUE_MAPS_URL}
            whatsappUrl={VENUE_WHATSAPP_URL}
            copiedAddress={copiedAddress}
            onCopyAddress={copyEstateAddress}
            onOpenEnquiry={() => openEnquiryModal()}
            onTrackEvent={trackSiteEvent}
          />
        </div>
      </main>

      {/* Footer matching Hero frame — full-background looping reel darkly faded & clearly visible */}
      <SiteFooter
        onOpenEnquiry={() => openEnquiryModal()}
        onOpenLegal={(mode) => setLegalModal(mode)}
        onHomeNavigate={scrollToTopInstant}
        footerBoxRef={footerBoxRef}
        footerVideoRef={footerVideoRef}
      />

      {/* Mobile sticky contact bar */}
      <div className="mobile-bar" role="region" aria-label="Quick contact actions">
        <a
          href={VENUE_PHONE_TEL}
          className="mobile-bar-btn"
          onClick={() => trackSiteEvent("contact_click", { channel: "phone", page: "bar" })}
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
          onClick={() => openEnquiryModal()}
        >
          Enquire
        </button>
      </div>

      {/* Sound equalizer toggle */}
      <button
        type="button"
        ref={soundBtnRef}
        className={`sound-btn${soundOff ? " off" : ""}`}
        onClick={() => setSoundOff((prev) => !prev)}
        aria-label={soundOff ? "Unmute sound" : "Mute sound"}
        aria-pressed={soundOff}
      >
        <span className="sound-bars" aria-hidden="true">
          <span className="sound-bar" />
          <span className="sound-bar" />
          <span className="sound-bar" />
          <span className="sound-bar" />
          <span className="sound-bar" />
        </span>
      </button>

      {/* Scroll-up circular progress trail button (replaces scrollbar) */}
      <button
        type="button"
        className="scroll-up-btn"
        onClick={() => scrollToTarget(0)}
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
    </>
  );
}
