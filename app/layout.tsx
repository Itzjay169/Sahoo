import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { Header } from "@/components/layout/Header";
import { ThemeBridge } from "@/components/ui/ThemeBridge";
import { BUSINESS } from "@/content/site";
import { getSiteUrl } from "@/lib/env";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: "variable",
  axes: ["wdth"],
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-ibm-plex-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f6fa" },
    { media: "(prefers-color-scheme: dark)", color: "#091119" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${BUSINESS.name} — CCTV Surveillance in ${BUSINESS.town}`,
    template: `%s | ${BUSINESS.name}`,
  },
  description: BUSINESS.summary,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "256x256" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS.name,
    title: `${BUSINESS.name} — CCTV Surveillance in ${BUSINESS.town}`,
    description: BUSINESS.summary,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: BUSINESS.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BUSINESS.name} — CCTV Surveillance in ${BUSINESS.town}`,
    description: BUSINESS.summary,
    images: ["/opengraph-image.png"],
  },
};

// Structured LocalBusiness JSON-LD containing strictly verified facts from the prompt
// and Google Maps listing (no ratings, reviews, pricing, or unverified claims).
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: BUSINESS.name,
  description: BUSINESS.summary,
  telephone: BUSINESS.phoneDisplay,
  email: BUSINESS.email,
  url: siteUrl,
  hasMap: BUSINESS.mapsShareUrl,
  founder: {
    "@type": "Person",
    name: BUSINESS.ownerName,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.streetAddress,
    addressLocality: BUSINESS.city,
    addressRegion: BUSINESS.state,
    postalCode: BUSINESS.postalCode,
    addressCountry: BUSINESS.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.coordinates.lat,
    longitude: BUSINESS.coordinates.lng,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  ],
};

// Root layout loading Archivo, IBM Plex Sans, and IBM Plex Mono fonts, the unified
// next-themes + Astryx ThemeBridge, sticky Header, floating Call/WhatsApp buttons, and JSON-LD.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivo.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="flex min-h-screen flex-col overflow-x-clip bg-[var(--bg-canvas)] text-[var(--ink-primary)] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        <ThemeBridge>
          <Header />
          <main id="main-content" className="flex-1 pb-[68px] md:pb-0">
            {children}
          </main>
          <FloatingActions />
        </ThemeBridge>
      </body>
    </html>
  );
}
