import type { Metadata } from "next";
import { Anton, Space_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://psw-template-penumbra.vercel.app"),
  title: {
    default: "PENUMBRA 2026",
    template: "%s | PENUMBRA"
  },
  description: "Three nights in the shadow of what comes next — sound, light, and machines learning to dream. Brutalist monochrome template.",
  openGraph: {
    title: "PENUMBRA 2026",
    description: "Three nights in the shadow of what comes next — sound, light, and machines learning to dream.",
    url: "https://psw-template-penumbra.vercel.app",
    siteName: "PENUMBRA",
    images: [
      {
        url: "/images/hero/image.jpg",
        width: 1920,
        height: 1080,
        alt: "Dramatic snow mountain peak casting shadows in deep twilight",
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PENUMBRA 2026",
    description: "Three nights in the shadow of what comes next — sound, light, and machines learning to dream.",
    images: ["/images/hero/image.jpg"],
  },
  alternates: {
    canonical: "./",
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://psw-template-penumbra.vercel.app/#website",
      "url": "https://psw-template-penumbra.vercel.app",
      "name": "PENUMBRA",
      "description": "Three nights in the shadow of what comes next — sound, light, and machines learning to dream."
    },
    {
      "@type": "Organization",
      "@id": "https://psw-template-penumbra.vercel.app/#organization",
      "name": "PENUMBRA",
      "url": "https://psw-template-penumbra.vercel.app",
      "logo": "https://psw-template-penumbra.vercel.app/images/hero/image.jpg",
      "sameAs": [
        "https://instagram.com/penumbra",
        "https://youtube.com/penumbra"
      ]
    },
    {
      "@type": "Festival",
      "@id": "https://psw-template-penumbra.vercel.app/#event",
      "name": "PENUMBRA Festival 2026",
      "description": "Three nights in the shadow of what comes next — sound, light, and machines learning to dream.",
      "startDate": "2026-10-16T18:00:00-07:00",
      "endDate": "2026-10-19T06:00:00-07:00",
      "eventStatus": "https://schema.org/EventScheduled",
      "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
      "location": {
        "@type": "Place",
        "name": "Mojave Desert Base",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Las Vegas",
          "addressRegion": "NV",
          "postalCode": "89101",
          "addressCountry": "US"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "36.175",
          "longitude": "-115.136"
        }
      },
      "organizer": {
        "@id": "https://psw-template-penumbra.vercel.app/#organization"
      },
      "offers": {
        "@type": "AggregateOffer",
        "lowPrice": "189.00",
        "highPrice": "589.00",
        "priceCurrency": "USD",
        "offerCount": "4",
        "url": "https://psw-template-penumbra.vercel.app"
      }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-on-dark font-mono overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
