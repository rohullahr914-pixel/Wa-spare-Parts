import type { Metadata } from "next";
import { siteConfig } from "@/constants/site";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.waspareparts.com").replace(/\/$/, "");
export const DEFAULT_OG_IMAGE = "/images/wa-spare-parts-logo.jpeg";

export const defaultSeoDescription =
  "WA Spare Parts supplies car spare parts, auto parts, and wholesale parts support from Kuala Lumpur with shipping available across Malaysia.";

export const seoKeywords = [
  "WA Spare Parts",
  "car spare parts Malaysia",
  "auto parts Kuala Lumpur",
  "wholesale car parts Malaysia",
  "Kuala Lumpur spare parts supplier",
  "Malaysia auto parts supplier",
];

type PageMetadataInput = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  image?: string;
};

export function createPageMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  image = DEFAULT_OG_IMAGE,
}: PageMetadataInput): Metadata {
  const canonical = path.startsWith("http") ? path : `${SITE_URL}${path === "/" ? "" : path}`;
  const fullTitle = title.includes(siteConfig.name) ? title : `${title} | ${siteConfig.name}`;

  return {
    title,
    description,
    keywords: Array.from(new Set([...seoKeywords, ...keywords])),
    alternates: {
      canonical,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: siteConfig.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
      locale: "en_MY",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AutoPartsStore",
    "@id": `${SITE_URL}/#local-business`,
    name: siteConfig.name,
    url: SITE_URL,
    logo: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
    image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
    description: defaultSeoDescription,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    priceRange: "RM",
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.city,
      addressCountry: "MY",
    },
    areaServed: {
      "@type": "Country",
      name: siteConfig.country,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    sameAs: [siteConfig.socials.tiktok].filter(Boolean),
    hasMap: siteConfig.googleMapsUrl,
  };
}
