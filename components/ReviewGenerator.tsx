"use client";

import { useCallback, useState } from "react";
import { Check, Copy, ExternalLink, RefreshCw, Star } from "lucide-react";
import { VENUE_MAPS_URL, trackSiteEvent } from "@/components/SiteChrome";

const OCCASIONS = [
  "Family Wedding",
  "Reception & Sangeet",
  "Luxury Island Resort Stay",
  "Engagement / Haldi",
  "Corporate Retreat",
] as const;

const HIGHLIGHTS = [
  "Private Island & Water Bridge",
  "16-Ft Glass Hall & Portico",
  "Peaceful Green Lawns & Lake",
  "Warm, Caring Staff",
  "Evening Lights & Floral Decor",
  "Quiet Garden Suites",
] as const;

function composeHumanReview({
  occasion,
  highlights,
  rating,
  visitorName,
  personalNote,
  variant,
}: {
  occasion: string;
  highlights: string[];
  rating: 4 | 5;
  visitorName: string;
  personalNote: string;
  variant: number;
}): string {
  const picked =
    highlights.length > 0
      ? highlights
      : ["Private Island & Water Bridge", "Warm, Caring Staff"];

  const joined =
    picked.length === 1
      ? picked[0].toLowerCase()
      : `${picked
          .slice(0, -1)
          .map((h) => h.toLowerCase())
          .join(", ")} and ${picked[picked.length - 1].toLowerCase()}`;

  const customLine = personalNote.trim() ? ` ${personalNote.trim()}` : "";
  const signOff = visitorName.trim() ? ` — ${visitorName.trim()}` : "";

  const drafts5: string[] = [
    `Walking onto The Vishwanath Farms for our ${occasion.toLowerCase()} felt like stepping into another world away from Patna's rush. Everything from ${joined} gave our family space to actually breathe, talk, and soak in every moment together. Our elders felt completely comfortable, and the evening reflections on the water are something we will cherish for years.${customLine}${signOff}`,
    `We visited The Vishwanath Farms for a ${occasion.toLowerCase()} and left with full hearts. Unlike cramped city halls, having ${joined} made the entire gathering feel peaceful, unhurried, and deeply personal. The team took care of small details before we even had to ask.${customLine}${signOff}`,
    `There is a rare calm at The Vishwanath Farms that photos barely capture. During our ${occasion.toLowerCase()}, ${joined} stood out to every single guest who attended. Watching family members walk across the island bridge at twilight felt truly special.${customLine}${signOff}`,
    `If you are looking for luxury mixed with genuine warmth in Patna, The Vishwanath Farms is unmatched. Our ${occasion.toLowerCase()} was surrounded by ${joined}, giving children room to play and grandparents serene corners to rest steps away from the celebrations.${customLine}${signOff}`,
  ];

  const drafts4: string[] = [
    `We had a lovely ${occasion.toLowerCase()} at The Vishwanath Farms. The ${joined} gave the whole celebration an open, refreshing resort feel far better than typical crowded venues in the city.${customLine}${signOff}`,
    `Really appreciated the calm atmosphere during our ${occasion.toLowerCase()} here. Having ${joined} across spacious green grounds made the day relaxing and memorable for our entire family.${customLine}${signOff}`,
  ];

  const pool = rating === 5 ? drafts5 : drafts4;
  return pool[variant % pool.length];
}

export default function ReviewGenerator() {
  const [occasion, setOccasion] = useState<string>(OCCASIONS[0]);
  const [highlights, setHighlights] = useState<string[]>([
    "Private Island & Water Bridge",
    "Warm, Caring Staff",
    "Evening Lights & Floral Decor",
  ]);
  const [rating, setRating] = useState<4 | 5>(5);
  const [visitorName, setVisitorName] = useState("");
  const [personalNote, setPersonalNote] = useState("");
  const [variant, setVariant] = useState(0);
  const [reviewText, setReviewText] = useState(() =>
    composeHumanReview({
      occasion: OCCASIONS[0],
      highlights: [
        "Private Island & Water Bridge",
        "Warm, Caring Staff",
        "Evening Lights & Floral Decor",
      ],
      rating: 5,
      visitorName: "",
      personalNote: "",
      variant: 0,
    })
  );
  const [copied, setCopied] = useState(false);

  const toggleHighlight = (item: string) => {
    const next = highlights.includes(item)
      ? highlights.length > 1
        ? highlights.filter((x) => x !== item)
        : highlights
      : highlights.length >= 4
      ? [...highlights.slice(1), item]
      : [...highlights, item];
    setHighlights(next);
    setReviewText(
      composeHumanReview({
        occasion,
        highlights: next,
        rating,
        visitorName,
        personalNote,
        variant,
      })
    );
    setCopied(false);
  };

  const selectOccasion = (nextOccasion: string) => {
    setOccasion(nextOccasion);
    setReviewText(
      composeHumanReview({
        occasion: nextOccasion,
        highlights,
        rating,
        visitorName,
        personalNote,
        variant,
      })
    );
    setCopied(false);
  };

  const selectRating = (nextRating: 4 | 5) => {
    setRating(nextRating);
    setReviewText(
      composeHumanReview({
        occasion,
        highlights,
        rating: nextRating,
        visitorName,
        personalNote,
        variant,
      })
    );
    setCopied(false);
  };

  const handleGenerate = useCallback(
    (nextVariant?: number) => {
      const v = typeof nextVariant === "number" ? nextVariant : variant + 1;
      setVariant(v);
      const text = composeHumanReview({
        occasion,
        highlights,
        rating,
        visitorName,
        personalNote,
        variant: v,
      });
      setReviewText(text);
      setCopied(false);
      trackSiteEvent("review_generated", { occasion, rating: String(rating) });
    },
    [highlights, occasion, personalNote, rating, variant, visitorName]
  );

  const copyReviewText = useCallback(async () => {
    if (typeof navigator !== "undefined" && navigator.clipboard && reviewText.trim()) {
      await navigator.clipboard.writeText(reviewText.trim()).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2600);
  }, [reviewText]);

  const handlePostToGoogle = async () => {
    await copyReviewText();
    trackSiteEvent("google_review_redirect", { rating: String(rating) });
    const link = document.createElement("a");
    link.href = VENUE_MAPS_URL;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div className="review-card">
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          paddingBottom: 18,
          borderBottom: "1px solid rgba(250, 247, 239, 0.14)",
        }}
      >
        <div>
          <span className="editorial-eyebrow" style={{ marginBottom: 6 }}>
            4.6 Rated on Google · 1,000+ Guest Stories
          </span>
          <h2
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(26px, 3vw, 38px)",
              fontWeight: 600,
              margin: 0,
              color: "var(--cream)",
              lineHeight: 1.05,
            }}
          >
            Write your review in seconds.
          </h2>
        </div>

        <div style={{ display: "inline-flex", gap: 6 }} role="group" aria-label="Select star rating">
          {([5, 4] as const).map((val) => {
            const active = rating === val;
            return (
              <button
                key={val}
                type="button"
                className={`review-chip${active ? " is-selected" : ""}`}
                onClick={() => selectRating(val)}
                style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
              >
                <Star
                  size={14}
                  fill={active ? "#0b281b" : "#e2cb7f"}
                  stroke={active ? "#0b281b" : "#e2cb7f"}
                />
                {val} Stars
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <span className="review-field-label">1. What brought you to the estate?</span>
        <div className="review-chip-grid">
          {OCCASIONS.map((item) => (
            <button
              key={item}
              type="button"
              className={`review-chip${occasion === item ? " is-selected" : ""}`}
              onClick={() => selectOccasion(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className="review-field-label">
          2. What stayed with you most? (Pick 1 to 4)
        </span>
        <div className="review-chip-grid">
          {HIGHLIGHTS.map((item) => (
            <button
              key={item}
              type="button"
              className={`review-chip${highlights.includes(item) ? " is-selected" : ""}`}
              onClick={() => toggleHighlight(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 14,
        }}
      >
        <div>
          <label htmlFor="review-name" className="review-field-label">
            3. Your Name (Optional)
          </label>
          <input
            id="review-name"
            type="text"
            className="form-input"
            placeholder="e.g. Ananya & family"
            value={visitorName}
            onChange={(e) => setVisitorName(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="review-note" className="review-field-label">
            4. Add a Personal Moment (Optional)
          </label>
          <input
            id="review-note"
            type="text"
            className="form-input"
            placeholder="e.g. Sunset tea by the lake was unforgettable."
            value={personalNote}
            onChange={(e) => setPersonalNote(e.target.value)}
          />
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <button
          type="button"
          className="btn-primary btn-gold"
          onClick={() => handleGenerate()}
        >
          <RefreshCw size={15} /> Generate Review
        </button>
      </div>

      <div className="review-output-box">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <span
            className="lbl"
            style={{ fontSize: 11, color: "#6b5c24", fontWeight: 600 }}
          >
            Your Ready-to-Post Google Review (Editable)
          </span>
          <button
            type="button"
            className="btn-outline-dark"
            style={{
              borderColor: "rgba(11, 40, 27, 0.35)",
              color: "#0b281b",
              minHeight: 36,
              padding: "0 14px",
              fontSize: 10.5,
            }}
            onClick={copyReviewText}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? "Copied!" : "Copy Text"}
          </button>
        </div>

        <textarea
          className="review-textarea"
          aria-label="Generated review text"
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
        />

        <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5, color: "#44544b" }}>
          Clicking <strong>Post Review on Google</strong> copies your words automatically and
          opens The Vishwanath Farms on Google so you can simply paste and submit.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 4 }}>
          <button
            type="button"
            className="btn-primary btn-gold"
            onClick={handlePostToGoogle}
          >
            Post Review on Google <ExternalLink size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
