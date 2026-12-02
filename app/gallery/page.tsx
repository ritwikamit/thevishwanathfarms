import type { Metadata } from "next";
import GalleryPageClient from "@/components/GalleryPageClient";

const siteUrl = (process.env.APP_URL || "https://thevishwanathfarms.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Photo Gallery | The Vishwanath Farms — Patna Resort",
  description:
    "Browse 51 real photos of front architecture, our private island lake, wedding decor, and celebrity guests at The Vishwanath Farms in Patna.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Photo Gallery | The Vishwanath Farms — Patna Resort",
    description:
      "Filter 51 real photos of The Milestone glass hall, The Island bridge, wedding styling, and guest arrivals in Patna.",
    url: `${siteUrl}/gallery`,
    images: [{ url: `${siteUrl}/photos/showcase/island-bridge.jpg`, width: 1200, height: 900 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Photo Gallery | The Vishwanath Farms — Patna Resort",
    description: "51 real estate photos of our private island, glass hall, and celebrations.",
    images: [`${siteUrl}/photos/showcase/island-bridge.jpg`],
  },
};

export default function GalleryPage() {
  return <GalleryPageClient />;
}
