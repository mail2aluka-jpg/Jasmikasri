import type { Metadata, Viewport } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { StudioShell } from "@/components/StudioShell";
import { getBranding } from "@/lib/assets";
import { SITE_CONFIG } from "@/data/site";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.brandName} | Creative Production Studio`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description:
    "Jasmika Sri Entertainment — International creative production studio crafting cinema, short films, commercials, photography, and visual storytelling.",
  keywords: [
    "Jasmika Sri Entertainment",
    "Creative Production Studio",
    "Cinematography",
    "Photography",
    "Short Films",
    "Advertisements",
    "Promotional Videos",
    "Visual Storytelling",
  ],
  openGraph: {
    title: SITE_CONFIG.brandName,
    description: SITE_CONFIG.tagline,
    type: "website",
    siteName: SITE_CONFIG.brandName,
    images: [
      {
        url: "/media/branding/logo.webp",
        width: 512,
        height: 512,
        alt: SITE_CONFIG.brandName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.brandName,
    description: SITE_CONFIG.tagline,
  },
};

export const viewport: Viewport = {
  themeColor: "#08090D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const branding = getBranding();

  return (
    <html
      lang="en"
      className={`${syne.variable} ${jakarta.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#08090D] text-white antialiased">
        <StudioShell logoSrc={branding.logo}>{children}</StudioShell>
      </body>
    </html>
  );
}
