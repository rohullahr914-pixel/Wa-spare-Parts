import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { DEFAULT_OG_IMAGE, SITE_URL, defaultSeoDescription, seoKeywords } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "WA Spare Parts | Car Spare Parts & Auto Parts in Kuala Lumpur",
    template: "%s | WA Spare Parts",
  },
  description: defaultSeoDescription,
  keywords: seoKeywords,
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "WA Spare Parts | Car Spare Parts & Auto Parts in Kuala Lumpur",
    description: defaultSeoDescription,
    url: SITE_URL,
    siteName: "WA Spare Parts",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "WA Spare Parts logo",
      },
    ],
    locale: "en_MY",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WA Spare Parts | Car Spare Parts & Auto Parts in Kuala Lumpur",
    description: defaultSeoDescription,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#05070c] text-white">{children}</body>
    </html>
  );
}
