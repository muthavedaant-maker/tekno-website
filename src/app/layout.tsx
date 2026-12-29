import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site, staticSite } from "@/lib/site";
import "./globals.css";

const manrope = localFont({ src: "../fonts/manrope-latin-wght-normal.woff2", variable: "--font-manrope", weight: "200 800", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Tekno Sales Corp | Global technology sourcing", template: "%s | Tekno Sales Corp" },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", locale: "en_US", images: [{ url: "/img/share.jpg", width: 1200, height: 630, alt: "Tekno Sales Corp" }] },
  // The GitHub Pages copy is temporary, so search engines should wait for the real domain.
  robots: staticSite ? { index: false } : undefined,
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#fcf8f2" };

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/icon.svg`,
  email: site.email,
  telephone: "+1-954-551-5389",
  address: { "@type": "PostalAddress", addressLocality: "Parkland", addressRegion: "FL", addressCountry: "US" },
  location: { "@type": "Place", name: "Warehouse", address: { "@type": "PostalAddress", streetAddress: "1915 N Orange Blossom Trl", addressLocality: "Orlando", addressRegion: "FL", postalCode: "32804", addressCountry: "US" } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.variable} data-scroll-behavior="smooth">
      <body className="antialiased">
        <a href="#main" className="btn btn-primary fixed top-3 left-3 z-[60] -translate-y-24 focus:translate-y-0">Skip to content</a>
        <Header />
        <main id="main" className="pb-[clamp(3rem,8vw,7.5rem)]">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </body>
    </html>
  );
}
