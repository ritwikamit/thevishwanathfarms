import type { Metadata } from "next";
import "./globals.css";

const siteUrl = (process.env.APP_URL || "https://thevishwanathfarms.com").replace(/\/$/, "");
const ogImageUrl = `${siteUrl}/assets/images/hero-poster.jpg`;

export const metadata: Metadata = {
  title: "The Vishwanath Farms | Luxury Island Resort & Weddings, Patna",
  description:
    "Discover Bihar's 15-acre private island resort in Bairiya, Patna. Explore The Island lake, 16-ft glass hall, garden suites, and effortless wedding planning.",
  keywords: [
    "The Vishwanath Farms",
    "luxury island resort Patna",
    "wedding venue in Patna",
    "destination wedding resort Bihar",
    "The Milestone banquet Patna",
    "The Island resort Bairiya Patna",
    "best marriage lawn Patna",
  ],
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "The Vishwanath Farms | Luxury Island Resort & Weddings, Patna",
    description:
      "A 15-acre private island sanctuary in Patna with a water bridge, 16-ft glass banquet hall, garden suites, and 4.6★ Google rating across 1,000+ reviews.",
    type: "website",
    url: `${siteUrl}/`,
    siteName: "The Vishwanath Farms",
    locale: "en_IN",
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: "The Vishwanath Farms Private Island Resort and Glass Banquet in Patna",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Vishwanath Farms | Luxury Island Resort & Weddings, Patna",
    description:
      "15-acre luxury island resort in Bairiya, Patna with a calm 50,000 sq ft lake, glass hall, and veranda suites.",
    images: [ogImageUrl],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const resortSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Resort", "EventVenue", "LocalBusiness"],
      "@id": `${siteUrl}/#business`,
      name: "The Vishwanath Farms",
      description:
        "15-acre luxury private island resort and celebration estate in Bairiya, Patna featuring a water bridge, ~50,000 sq ft Oasis lake, 16-ft glass hall, and garden veranda suites.",
      url: `${siteUrl}/`,
      telephone: "+919955997964",
      priceRange: "₹₹₹",
      image: [
        ogImageUrl,
        `${siteUrl}/photos/showcase/island-bridge.jpg`,
        `${siteUrl}/photos/showcase/front-portico.jpg`,
      ],
      logo: `${siteUrl}/assets/images/vishwanath-logo.png`,
      hasMap: "https://www.google.com/maps?ftid=0x39f2a160bce1ade5:0x54532776d4d90ce3",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Bairiya Chakbairiya Road, Bairiya",
        addressLocality: "Patna",
        addressRegion: "Bihar",
        postalCode: "800007",
        addressCountry: "IN",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.6",
        reviewCount: "1000",
        bestRating: "5",
      },
      sameAs: [
        "https://www.instagram.com/the.vishwanath.farms/",
        "https://www.facebook.com/TheVishwanathFarms/",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What makes The Vishwanath Farms different from a city banquet hall?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It is a 15-acre luxury resort featuring a private island reached over ~50,000 sq ft of calm water, lawn-facing veranda suites, and a 16-foot pillar-free glass hall.",
          },
        },
        {
          "@type": "Question",
          name: "Where is The Vishwanath Farms located and is parking easy?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Located on Bairiya Chakbairiya Road in Bairiya, Patna (800007) just off Patna–Gaya Road, with doorstep portico drop-off and parking for up to 200 cars.",
          },
        },
        {
          "@type": "Question",
          name: "Can ceremonies be hosted on the Private Island and indoors together?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Families commonly pair sunlit haldis beside garden fountains, sunset varmala on The Island, and dinner indoors at The Milestone glass hall.",
          },
        },
        {
          "@type": "Question",
          name: "Are overnight luxury rooms available for families?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, lawn-facing veranda suites and island-side rooms let families rest comfortably steps away from celebrations.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(resortSchema) }}
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
