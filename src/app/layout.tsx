import type { Metadata } from "next";
import { Manrope, Cormorant_Garamond, Inter } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://ggd-group.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "GGD GROUP PTY LTD | Architectural Bricklaying & Masonry — Park Ridge QLD",
    template: "%s | GGD GROUP PTY LTD",
  },
  description:
    "GGD GROUP PTY LTD delivers precision bricklaying, blockwork, architectural brickwork, brick veneer, boundary walls, repointing, and masonry repairs across Park Ridge, Logan, and Greater Brisbane, Queensland.",
  keywords: [
    "Bricklayers Park Ridge",
    "Bricklaying Park Ridge",
    "Bricklayers Logan",
    "Bricklaying Brisbane",
    "Residential bricklaying Queensland",
    "Commercial bricklaying Brisbane",
    "Blocklaying Queensland",
    "Brickwork contractors Brisbane",
    "Architectural brickwork Australia",
    "GGD GROUP PTY LTD",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "GGD GROUP PTY LTD — Built Brick by Brick. Crafted to Last.",
    description:
      "Specialist bricklaying, blockwork, brick veneer, architectural brickwork, boundary walls, repointing and masonry repairs across Park Ridge, Logan and Greater Brisbane, Queensland.",
    url: SITE_URL,
    siteName: "GGD GROUP PTY LTD",
    type: "website",
    locale: "en_AU",
    images: [
      {
        url: `${SITE_URL}/images/ggd-residence-dusk.jpg`,
        width: 1200,
        height: 630,
        alt: "GGD GROUP PTY LTD — Luxury Australian Brick Residence & Masonry Craftsmanship",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GGD GROUP PTY LTD | Bricklaying & Masonry Craftsmanship",
    description:
      "Built Brick by Brick. Crafted to Last. Residential and commercial bricklaying, blockwork & masonry in Park Ridge QLD 4125, Australia.",
    images: [`${SITE_URL}/images/ggd-residence-dusk.jpg`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: "GGD GROUP PTY LTD",
    description:
      "Specialist bricklaying, blockwork, architectural brickwork, and masonry services based in Park Ridge, Queensland.",
    url: SITE_URL,
    address: {
      "@type": "PostalAddress",
      streetAddress: "20 Mexicanus Dr",
      addressLocality: "Park Ridge",
      addressRegion: "QLD",
      postalCode: "4125",
      addressCountry: "AU",
    },
    hasMap: "https://maps.app.goo.gl/quAjANc5wnw5mPnM8",
    areaServed: [
      "Park Ridge",
      "Logan",
      "Brisbane",
      "South Brisbane",
      "Browns Plains",
      "Greenbank",
      "Jimboomba",
      "Springfield",
    ],
  };

  return (
    <html
      lang="en-AU"
      className={`${manrope.variable} ${cormorant.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#F3F1EC] text-[#141517] font-sans antialiased selection:bg-[#D89A3C] selection:text-[#141517]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#D89A3C] focus:text-[#141517] focus:px-4 focus:py-2.5 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.16em] focus:rounded-full"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
