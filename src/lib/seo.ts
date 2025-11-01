import type { Metadata } from "next";

export const baseUrl =
  process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

/**
 * Default SEO metadata
 */
export const defaultMeta: Metadata = {
  title: "Sanmi Akinwunmi | Frontend Developer",
  description: "Crafting performant, modular, and aesthetic web experiences.",
  metadataBase: new URL(baseUrl),

  // 🧭 SEO Core
  keywords: [
    "Frontend Developer",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Web Developer",
    "UI Engineer",
    "Modern Web Apps",
    "Performance",
    "Accessibility",
    "Sanmi Akinwunmi",
  ],
  authors: [
    {
      name: "Sanmi Akinwunmi",
      url: baseUrl,
    },
  ],
  creator: "Sanmi Akinwunmi",
  publisher: "Sanmi Akinwunmi",
  robots: {
    index: true,
    follow: true,
    nocache: false,
  },
  alternates: {
    canonical: baseUrl,
  },
  category: "Portfolio",

  // 🌐 Open Graph (for social previews)
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Sanmi Akinwunmi",
    title: "Sanmi Akinwunmi | Frontend Developer",
    description: "Crafting performant, modular, and aesthetic web experiences.",
    url: baseUrl,
    images: [
      {
        url: `${baseUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Sanmi Akinwunmi Portfolio",
      },
    ],
  },

  // 🐦 Twitter Preview
  twitter: {
    card: "summary_large_image",
    title: "Sanmi Akinwunmi | Frontend Developer",
    description: "Crafting performant, modular, and aesthetic web experiences.",
    creator: "@sanmi_hq",
    images: [`${baseUrl}/og-image.png`],
  },
};

/**
 * Helper to generate per-page SEO metadata dynamically
 */
export function generateMeta({
  title,
  description,
  path = "",
  image,
  keywords,
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  keywords?: string[] | string;
}): Metadata {
  const url = `${baseUrl}${path}`;

  // ✅ Normalize keywords to always be an array
  const normalizedKeywords =
    typeof keywords === "string"
      ? [keywords]
      : keywords ??
        (Array.isArray(defaultMeta.keywords) ? defaultMeta.keywords : []);

  // 🪄 Auto-generate OG image if not provided
  const ogImage =
    image ??
    `${baseUrl}/api/og?title=${encodeURIComponent(
      title
    )}&description=${encodeURIComponent(description)}`;

  return {
    ...defaultMeta,
    title,
    description,
    keywords: normalizedKeywords,
    openGraph: {
      ...defaultMeta.openGraph,
      title,
      description,
      url,
      images: [{ url: ogImage }],
    },
    twitter: {
      ...defaultMeta.twitter,
      title,
      description,
      images: [ogImage],
    },
    alternates: {
      canonical: url,
    },
  };
}
