import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://ggd-group.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "GGD GROUP PTY LTD | Luxury Construction & Building Services QLD",
    template: "%s | GGD GROUP PTY LTD",
  },
  description:
    "GGD GROUP PTY LTD is a premier construction and building services company based in Park Ridge QLD 4125, Australia. Residential & commercial construction, civil engineering, renovations, architecture & general contracting.",
  keywords: [
    "GGD GROUP PTY LTD",
    "Construction Company Park Ridge QLD",
    "Residential Construction Queensland",
    "Commercial Construction Brisbane",
    "Renovation and Remodeling QLD",
    "Civil Engineering Park Ridge",
    "General Contracting Queensland",
  ],
  openGraph: {
    title: "GGD GROUP PTY LTD | Building Your Vision, Creating Your Future.",
    description:
      "Premier residential, commercial, renovation, civil engineering, and architectural building services in Park Ridge QLD 4125, Australia.",
    url: SITE_URL,
    siteName: "GGD GROUP PTY LTD",
    type: "website",
    locale: "en_AU",
  },
  twitter: {
    card: "summary_large_image",
    title: "GGD GROUP PTY LTD | Building Your Vision, Creating Your Future.",
    description:
      "Luxury residential & commercial construction, renovations, civil engineering & general contracting in Park Ridge QLD 4125, Australia.",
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
      className={`${cormorant.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#FCFBF8] text-[#141517] font-sans antialiased selection:bg-[#C59D3F] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#121417] focus:text-[#EAB308] focus:px-4 focus:py-2.5 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.18em]"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "GeneralContractor",
              name: "GGD GROUP PTY LTD",
              description:
                "Construction and building services company in Park Ridge QLD 4125, Australia specializing in residential construction, commercial construction, renovations, civil engineering, architecture & planning, and general contracting.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "20 Mexicanus Dr",
                addressLocality: "Park Ridge",
                addressRegion: "QLD",
                postalCode: "4125",
                addressCountry: "AU",
              },
              areaServed: "South East Queensland, Australia",
              url: "https://ggdgroup.com.au",
            }),
          }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
