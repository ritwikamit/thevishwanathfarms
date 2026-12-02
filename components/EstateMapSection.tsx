"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMapsLibrary,
} from "@vis.gl/react-google-maps";
import { ArrowRight, Check, Copy, ExternalLink, MapPin } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";

interface ResolvedVenuePlace {
  name: string;
  formattedAddress: string;
  location: google.maps.LatLngLiteral;
}

interface EstateMapSectionProps {
  apiKey: string;
  venueAddress: string;
  mapsDirectionsUrl: string;
  whatsappUrl: string;
  copiedAddress: boolean;
  onCopyAddress: () => void;
  onOpenEnquiry: () => void;
  onTrackEvent: (name: string, props: Record<string, string>) => void;
}

const VENUE_TEXT_QUERY =
  "The Vishwanath Farms, Bairiya Chakbairiya Road, Bairiya, Patna, Bihar 800007";

const PUBLIC_EMBED_URL =
  "https://maps.google.com/maps?q=The%20Vishwanath%20Farms%2C%20Bairiya%20Chakbairiya%20Road%2C%20Bairiya%2C%20Patna%2C%20Bihar%20800007&t=&z=15&ie=UTF8&iwloc=&output=embed";

// Register two-tier Maps JS / tile quota listener once per browser session
let gmpQuotaTapInstalled = false;
function installGmpQuotaTap() {
  if (typeof window === "undefined" || gmpQuotaTapInstalled) return;
  gmpQuotaTapInstalled = true;

  const win = window as Window & { gm_authFailure?: () => void };
  const prevAuthFailure = win.gm_authFailure;
  win.gm_authFailure = () => {
    prevAuthFailure?.();
    window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
  };

  const origError = console.error;
  console.error = (...args: unknown[]) => {
    origError.apply(console, args);
    const msg = args.map((a) => String(a)).join(" ");
    if (
      msg.includes("OverQuotaMapError") ||
      msg.includes("QuotaExceededError") ||
      msg.includes("RESOURCE_EXHAUSTED")
    ) {
      window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
    }
  };
}

function InteractiveEmbedFrame({
  apiKey,
  mapsDirectionsUrl,
  onTrackEvent,
}: {
  apiKey?: string;
  mapsDirectionsUrl: string;
  onTrackEvent: (name: string, props: Record<string, string>) => void;
}) {
  const src = apiKey
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(
        apiKey
      )}&q=${encodeURIComponent(VENUE_TEXT_QUERY)}&zoom=15`
    : PUBLIC_EMBED_URL;

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <iframe
        title="The Vishwanath Farms Interactive Map"
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        style={{
          border: 0,
          width: "100%",
          height: "100%",
          minHeight: 340,
          display: "block",
          filter: "contrast(1.03) saturate(0.95)",
        }}
      />
      <a
        href={mapsDirectionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="map-overlay-directions"
        onClick={() => onTrackEvent("directions_click", { page: "map_overlay" })}
      >
        Open in Google Maps <ExternalLink size={13} />
      </a>
    </div>
  );
}

function VenueMapCanvas({
  apiKey,
  venueAddress,
  mapsDirectionsUrl,
  onTrackEvent,
}: {
  apiKey: string;
  venueAddress: string;
  mapsDirectionsUrl: string;
  onTrackEvent: (name: string, props: Record<string, string>) => void;
}) {
  const placesLib = useMapsLibrary("places");
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedVenuePlace | null>(null);
  const [lookupError, setLookupError] = useState(false);
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  useEffect(() => {
    if (!placesLib) return;
    let active = true;

    async function lookupVenue() {
      try {
        const { Place } = placesLib!;
        const { places } = await Place.searchByText({
          textQuery: VENUE_TEXT_QUERY,
          fields: ["id", "displayName", "formattedAddress", "location"],
        });

        let match = places?.[0];
        if (!match) {
          const fallback = await Place.searchByText({
            textQuery: "The Vishwanath Farms Patna",
            fields: ["id", "displayName", "formattedAddress", "location"],
          });
          match = fallback.places?.[0];
        }

        if (active && match?.location) {
          setResolvedPlace({
            name: match.displayName || "The Vishwanath Farms",
            formattedAddress: match.formattedAddress || venueAddress,
            location: {
              lat: match.location.lat(),
              lng: match.location.lng(),
            },
          });
        } else if (active) {
          setLookupError(true);
        }
      } catch (err: unknown) {
        const message = String(err);
        if (
          message.includes("RESOURCE_EXHAUSTED") ||
          message.includes("OVER_QUERY_LIMIT") ||
          message.includes("429")
        ) {
          window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
        }
        if (active) setLookupError(true);
      }
    }

    lookupVenue();
    return () => {
      active = false;
    };
  }, [placesLib, venueAddress]);

  if (lookupError || !resolvedPlace) {
    return (
      <InteractiveEmbedFrame
        apiKey={apiKey}
        mapsDirectionsUrl={mapsDirectionsUrl}
        onTrackEvent={onTrackEvent}
      />
    );
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      colorScheme="LIGHT"
      defaultCenter={resolvedPlace.location}
      defaultZoom={15}
      gestureHandling="cooperative"
      disableDefaultUI={false}
      mapTypeControl={false}
      streetViewControl={false}
      fullscreenControl={true}
      internalUsageAttributionIds={["gmp_mcp_codeassist_v1_aistudio"]}
      style={{ width: "100%", height: "100%" }}
    >
      <AdvancedMarker
        ref={markerRef}
        position={resolvedPlace.location}
        title={resolvedPlace.name}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin
          background="#cbb061"
          borderColor="#0b281b"
          glyphColor="#081c13"
          scale={1.25}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={270}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div style={{ color: "#0b281b", padding: "2px 4px" }}>
            <strong style={{ display: "block", fontSize: 14, marginBottom: 4 }}>
              {resolvedPlace.name}
            </strong>
            <p style={{ margin: "0 0 8px", fontSize: 12.5, lineHeight: 1.45, color: "#2b4235" }}>
              {resolvedPlace.formattedAddress}
            </p>
            <a
              href={mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: "#92721e",
                textDecoration: "underline",
              }}
              onClick={() => onTrackEvent("directions_click", { page: "map_infowindow" })}
            >
              Get Directions on Google Maps
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

const emptySubscribe = () => () => {};
const getClientMapsKeySnapshot = () => {
  const win = window as Window & {
    GOOGLE_MAPS_API_KEY?: string;
    NEXT_PUBLIC_GOOGLE_MAPS_API_KEY?: string;
  };
  return (
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ||
    win.GOOGLE_MAPS_API_KEY ||
    win.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ||
    ""
  );
};
const getServerMapsKeySnapshot = () => "";

export default function EstateMapSection({
  apiKey,
  venueAddress,
  mapsDirectionsUrl,
  whatsappUrl,
  copiedAddress,
  onCopyAddress,
  onOpenEnquiry,
  onTrackEvent,
}: EstateMapSectionProps) {
  const clientDetectedKey = useSyncExternalStore(
    emptySubscribe,
    getClientMapsKeySnapshot,
    getServerMapsKeySnapshot
  );
  const effectiveApiKey = apiKey || clientDetectedKey;
  const [authFailed, setAuthFailed] = useState(false);

  useEffect(() => {
    installGmpQuotaTap();
    const onQuotaOrAuthFail = () => setAuthFailed(true);
    window.addEventListener("gmp-quota-exceeded", onQuotaOrAuthFail);
    return () => {
      window.removeEventListener("gmp-quota-exceeded", onQuotaOrAuthFail);
    };
  }, []);

  return (
    <section
      id="location"
      className="editorial-section editorial-section--white"
      aria-label="Estate Location and Map"
    >
      <div className="editorial-inner">
        <div className="map-section-grid">
          <div className="map-info-col">
            <p className="editorial-eyebrow">Location &amp; Arrival</p>
            <h2 className="editorial-h2">
              Peaceful grounds, easy to reach in Patna.
            </h2>
            <p className="editorial-lead">
              Set along Bairiya Chakbairiya Road with wide open arrival lanes and
              space for up to 200 cars, the estate welcomes families and guests
              without city traffic stress.
            </p>

            <div className="contact-card" style={{ display: "grid", gap: 18 }}>
              <div
                style={{
                  display: "flex",
                  gap: 12,
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <MapPin
                    size={18}
                    style={{ color: "#7d6118", marginTop: 3, flexShrink: 0 }}
                  />
                  <div>
                    <strong
                      className="lbl"
                      style={{
                        fontSize: 11,
                        display: "block",
                        marginBottom: 4,
                        color: "#6b5010",
                      }}
                    >
                      Estate Address
                    </strong>
                    <p
                      style={{
                        margin: 0,
                        fontSize: 15,
                        lineHeight: 1.55,
                        color: "#1e2d24",
                      }}
                    >
                      {venueAddress}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn-outline-dark"
                  style={{ minHeight: 38, minWidth: 38, padding: "0 12px", flexShrink: 0 }}
                  onClick={onCopyAddress}
                  aria-label="Copy address"
                >
                  {copiedAddress ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              <div className="map-action-row">
                <button
                  type="button"
                  className="btn-primary btn-gold"
                  onClick={onOpenEnquiry}
                >
                  Plan a Visit / Enquire <ArrowRight size={15} />
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-dark"
                  onClick={() =>
                    onTrackEvent("contact_click", {
                      channel: "whatsapp",
                      page: "location",
                    })
                  }
                >
                  <WhatsAppIcon size={15} /> WhatsApp Us
                </a>

                <a
                  href={mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-dark"
                  onClick={() =>
                    onTrackEvent("directions_click", { page: "location" })
                  }
                >
                  <ExternalLink size={14} /> Directions
                </a>
              </div>
            </div>
          </div>

          <div className="map-frame-card">
            <div className="map-canvas-wrap">
              {effectiveApiKey && !authFailed ? (
                <APIProvider
                  apiKey={effectiveApiKey}
                  libraries={["places", "marker"]}
                  language="en"
                  region="IN"
                >
                  <VenueMapCanvas
                    apiKey={effectiveApiKey}
                    venueAddress={venueAddress}
                    mapsDirectionsUrl={mapsDirectionsUrl}
                    onTrackEvent={onTrackEvent}
                  />
                </APIProvider>
              ) : (
                <InteractiveEmbedFrame
                  mapsDirectionsUrl={mapsDirectionsUrl}
                  onTrackEvent={onTrackEvent}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
