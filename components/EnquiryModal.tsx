"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, X } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const VENUE_WHATSAPP_BASE = "https://wa.me/919955997964";

interface EnquiryModalProps {
  open: boolean;
  onClose: () => void;
  initialVenueSlug?: string;
  initialEventType?: string;
  onTrackEvent: (name: string, props: Record<string, string>) => void;
}

export function LegalModal({
  mode,
  onClose,
}: {
  mode: "privacy" | "terms" | null;
  onClose: () => void;
}) {
  if (!mode) return null;

  return (
    <div
      className="overlay-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={mode === "privacy" ? "Privacy Notice" : "Enquiry & Venue Terms"}
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>
        <p className="editorial-eyebrow">The Vishwanath Farms</p>
        <h3 className="venue-panel-title">
          {mode === "privacy" ? "Privacy Notice" : "Enquiry & Venue Terms"}
        </h3>
        {mode === "privacy" ? (
          <div style={{ fontSize: 15, lineHeight: 1.65, opacity: 0.9 }}>
            <p>
              When you submit an enquiry, we collect your name, telephone number,
              optional email address, and event details (event type, proposed date,
              preferred setting, and guest estimate) solely to respond to your request,
              provide venue quotations, and coordinate private walkthroughs.
            </p>
            <p style={{ marginTop: 12 }}>
              Personal contact details are restricted to the estate coordination team
              and are never published. You may request updates or deletion of your
              enquiry record at any time via WhatsApp or direct concierge contact.
              Interactive location features use Google Maps and are subject to Google
              Maps Terms of Service.
            </p>
          </div>
        ) : (
          <div style={{ fontSize: 15, lineHeight: 1.65, opacity: 0.9 }}>
            <p>
              Submitting an enquiry requests availability and a tailored quotation. It
              does not reserve or lock an event date.
            </p>
            <p style={{ marginTop: 12 }}>
              Exact seating layouts, catering arrangements, timings, suite assignments,
              and booking terms for The Milestone and The Island are confirmed in writing
              by The Vishwanath Farms team following your enquiry and estate visit.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function EnquiryModal(props: EnquiryModalProps) {
  if (!props.open) return null;
  const presetKey = `${props.initialVenueSlug || "the-milestone"}:${props.initialEventType || "Wedding"}`;
  return (
    <EnquiryModalDialog
      key={presetKey}
      onClose={props.onClose}
      initialVenueSlug={props.initialVenueSlug}
      initialEventType={props.initialEventType}
      onTrackEvent={props.onTrackEvent}
    />
  );
}

function EnquiryModalDialog({
  onClose,
  initialVenueSlug = "the-milestone",
  initialEventType = "Wedding",
  onTrackEvent,
}: Omit<EnquiryModalProps, "open">) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [eventType, setEventType] = useState(initialEventType);
  const [eventDate, setEventDate] = useState("");
  const [dateUndecided, setDateUndecided] = useState(false);
  const [venueSlug, setVenueSlug] = useState(initialVenueSlug);
  const [guestCount, setGuestCount] = useState("");
  const [roomRequirement, setRoomRequirement] = useState("");
  const [days, setDays] = useState("");
  const [message, setMessage] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [idempotencyKey, setIdempotencyKey] = useState(() =>
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : String(Date.now())
  );
  const [enquiryStarted, setEnquiryStarted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<{
    reference: string;
    whatsappUrl: string;
  } | null>(null);
  const [legalPreview, setLegalPreview] = useState<"privacy" | null>(null);

  const handleEnquiryFocus = () => {
    if (!enquiryStarted) {
      setEnquiryStarted(true);
      onTrackEvent("enquiry_start", { page: window.location.pathname, venue_slug: venueSlug });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setFieldErrors({});

    if (honeypot.trim()) return;

    const errors: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      errors.name = "Please enter your name.";
    }
    const cleanPhone = phone.replace(/[^\d+]/g, "");
    if (!cleanPhone || cleanPhone.length < 7) {
      errors.phone = "Please enter a valid contact number.";
    }
    if (!eventType.trim()) {
      errors.eventType = "Please choose an event type.";
    }
    if (!dateUndecided && !eventDate.trim()) {
      errors.eventDate = "Please pick a date or mark undecided.";
    }
    if (!privacyAccepted) {
      errors.privacyAccepted = "Please acknowledge the privacy notice.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitError("Please check the highlighted fields before continuing to WhatsApp.");
      return;
    }

    setSubmitting(true);

    const venueReadable =
      venueSlug === "the-milestone"
        ? "The Milestone (Glass Hall & Lawns)"
        : venueSlug === "the-island"
        ? "The Island (Private Waterside Resort Sanctuary)"
        : "Both / Full Resort & Estate Advice";

    const lines = [
      "Hello The Vishwanath Farms, I would like to enquire about hosting an event:",
      `• Name: ${name.trim()}`,
      `• Contact: ${phone.trim()}`,
      email.trim() ? `• Email: ${email.trim()}` : null,
      `• Event Type: ${eventType}`,
      `• Preferred Setting: ${venueReadable}`,
      `• Proposed Date: ${dateUndecided ? "Undecided" : eventDate}`,
      guestCount.trim() ? `• Guest Estimate: ${guestCount.trim()}` : null,
      days.trim() ? `• Event Days: ${days.trim()}` : null,
      roomRequirement.trim() ? `• Rooms Needed: ${roomRequirement.trim()}` : null,
      message.trim() ? `• Notes: ${message.trim()}` : null,
    ].filter(Boolean) as string[];

    const whatsappUrl = `${VENUE_WHATSAPP_BASE}?text=${encodeURIComponent(lines.join("\n"))}`;

    const link = document.createElement("a");
    link.href = whatsappUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();

    setSubmitSuccess({ reference: "WHATSAPP", whatsappUrl });
    onTrackEvent("enquiry_success", {
      venue_slug: venueSlug,
      event_type: eventType,
    });

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          eventType,
          eventDate: dateUndecided ? undefined : eventDate,
          dateUndecided,
          venueSlug,
          guestCount: guestCount ? Number(guestCount) : undefined,
          roomRequirement,
          days: days ? Number(days) : undefined,
          message,
          privacyAccepted,
          marketingOptIn: false,
          website: honeypot,
          source: "popup-whatsapp-enquiry",
          idempotencyKey,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.reference) {
          setSubmitSuccess({ reference: data.reference, whatsappUrl });
        }
        setIdempotencyKey(
          typeof crypto !== "undefined" && crypto.randomUUID
            ? crypto.randomUUID()
            : String(Date.now())
        );
      }
    } catch {
      // WhatsApp redirect already triggered
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div
        className="overlay-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label="Event Enquiry Dialog"
        onClick={onClose}
      >
        <div className="enquiry-modal-card" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close enquiry dialog"
          >
            <X size={18} />
          </button>

          <p className="editorial-eyebrow">The Vishwanath Farms · Direct Enquiry</p>
          <h3 className="venue-panel-title">Share your celebration plans.</h3>
          <p className="enquiry-modal-sub">
            Fill in your details below and continue directly to our team on WhatsApp.
          </p>

          {submitSuccess ? (
            <div
              role="status"
              aria-live="polite"
              style={{ display: "grid", gap: 16, padding: "10px 0" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#7d5f12" }}>
                <CheckCircle2 size={24} />
                <span className="lbl" style={{ fontSize: 12 }}>
                  Ready to continue on WhatsApp
                </span>
              </div>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: "#8a6914" }}>
                Your enquiry details are formatted and ready for WhatsApp. If WhatsApp
                did not open automatically, tap the button below.{" "}
                <strong>Your date is not reserved yet.</strong>
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                <a
                  href={submitSuccess.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary btn-gold"
                >
                  <WhatsAppIcon size={15} /> Open WhatsApp Chat
                </a>
                <button
                  type="button"
                  className="btn-outline-dark"
                  onClick={() => {
                    setSubmitSuccess(null);
                    setMessage("");
                  }}
                >
                  Edit Enquiry Details
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              onFocus={handleEnquiryFocus}
              noValidate
              className="form-grid"
            >
              <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
                <label htmlFor="vf-website">Website</label>
                <input
                  id="vf-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="vf-name" className="form-label">
                  Full Name *
                </label>
                <input
                  id="vf-name"
                  type="text"
                  required
                  className="form-input"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                {fieldErrors.name && (
                  <span className="form-error">{fieldErrors.name}</span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="vf-phone" className="form-label">
                  Contact / WhatsApp *
                </label>
                <input
                  id="vf-phone"
                  type="tel"
                  required
                  className="form-input"
                  placeholder="Your contact number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                {fieldErrors.phone && (
                  <span className="form-error">{fieldErrors.phone}</span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="vf-email" className="form-label">
                  Email (Optional)
                </label>
                <input
                  id="vf-email"
                  type="email"
                  className="form-input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="vf-event-type" className="form-label">
                  Event Type *
                </label>
                <select
                  id="vf-event-type"
                  className="form-select"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                >
                  <option value="Wedding">Wedding</option>
                  <option value="Reception / Sangeet">Reception / Sangeet</option>
                  <option value="Luxury Resort Stay & Gathering">
                    Luxury Resort Stay &amp; Gathering
                  </option>
                  <option value="Corporate Conference / Gala">
                    Corporate Conference / Gala
                  </option>
                  <option value="Social Celebration">Social Celebration</option>
                </select>
                {fieldErrors.eventType && (
                  <span className="form-error">{fieldErrors.eventType}</span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="vf-date" className="form-label">
                  Proposed Date {dateUndecided ? "(Undecided)" : "*"}
                </label>
                <input
                  id="vf-date"
                  type="date"
                  className="form-input"
                  disabled={dateUndecided}
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                />
                {fieldErrors.eventDate && (
                  <span className="form-error">{fieldErrors.eventDate}</span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="vf-venue" className="form-label">
                  Preferred Setting
                </label>
                <select
                  id="vf-venue"
                  className="form-select"
                  value={venueSlug}
                  onChange={(e) => setVenueSlug(e.target.value)}
                >
                  <option value="the-milestone">The Milestone</option>
                  <option value="the-island">The Island</option>
                  <option value="both">Both / Full Resort Advice</option>
                </select>
              </div>

              <div className="form-field form-field--full">
                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    checked={dateUndecided}
                    onChange={(e) => setDateUndecided(e.target.checked)}
                  />
                  <span>Our celebration date is undecided</span>
                </label>
              </div>

              <div className="form-field">
                <label htmlFor="vf-guests" className="form-label">
                  Guest Estimate (Optional)
                </label>
                <input
                  id="vf-guests"
                  type="number"
                  min={1}
                  className="form-input"
                  placeholder="e.g. 400"
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="vf-days" className="form-label">
                  Days / Suites Needed (Optional)
                </label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  <input
                    id="vf-days"
                    type="number"
                    min={1}
                    className="form-input"
                    placeholder="Days"
                    aria-label="Number of days"
                    value={days}
                    onChange={(e) => setDays(e.target.value)}
                  />
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Rooms"
                    aria-label="Room requirement"
                    value={roomRequirement}
                    onChange={(e) => setRoomRequirement(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-field form-field--full">
                <label htmlFor="vf-message" className="form-label">
                  Celebration Notes or Visit Preference (Optional)
                </label>
                <textarea
                  id="vf-message"
                  rows={3}
                  maxLength={2000}
                  className="form-textarea"
                  placeholder="Tell us about your ceremony, corporate event or preferred visit time..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <div className="form-field form-field--full">
                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    checked={privacyAccepted}
                    onChange={(e) => setPrivacyAccepted(e.target.checked)}
                  />
                  <span>
                    I acknowledge the{" "}
                    <button
                      type="button"
                      onClick={() => setLegalPreview("privacy")}
                      style={{
                        background: "none",
                        border: 0,
                        padding: 0,
                        color: "#7d5f12",
                        textDecoration: "underline",
                        cursor: "pointer",
                        fontWeight: 600,
                      }}
                    >
                      privacy notice
                    </button>{" "}
                    for handling my event enquiry. *
                  </span>
                </label>
                {fieldErrors.privacyAccepted && (
                  <span className="form-error">{fieldErrors.privacyAccepted}</span>
                )}
              </div>

              {submitError && (
                <div
                  className="form-field form-field--full"
                  role="alert"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "12px 14px",
                    borderRadius: 6,
                    background: "rgba(181, 71, 42, 0.08)",
                    border: "1px solid rgba(181, 71, 42, 0.25)",
                    color: "#b5472a",
                    fontSize: 13.5,
                  }}
                >
                  <AlertCircle size={17} style={{ flexShrink: 0 }} />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="form-field form-field--full">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary btn-gold"
                  style={{ width: "100%" }}
                >
                  <WhatsAppIcon size={16} />
                  {submitting ? "Opening WhatsApp..." : "Continue to WhatsApp"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      <LegalModal mode={legalPreview} onClose={() => setLegalPreview(null)} />
    </>
  );
}
