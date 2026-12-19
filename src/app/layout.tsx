import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import "./globals.css";
import { Mark } from "@/components/Logo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { Motion } from "@/components/Motion";
import { SITE } from "@/lib/site";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#012b39",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "furniture manufacturer India",
    "custom sofa maker",
    "modular sofas",
    "upholstered beds",
    "bespoke furniture",
    "furniture portfolio",
  ],
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    url: SITE.url,
    locale: "en_IN",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  name: SITE.name,
  description: SITE.description,
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postal,
    addressCountry: SITE.address.country,
  },
  sameAs: Object.values(SITE.social),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks the page as JS-capable before first paint, so scroll
            animations never flash and nothing is hidden if JS fails. */}
        <script dangerouslySetInnerHTML={{ __html:
              "var h=document.documentElement;h.classList.add('js');setTimeout(function(){if(!window.__m)h.classList.remove('js')},4000);try{if(location.pathname==='/'&&!sessionStorage.getItem('ci')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){h.classList.add('intro-on');sessionStorage.setItem('ci','1')}}catch(e){}" }} />
      </head>
      <body className="min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2 focus:text-brand-deep"
        >
          Skip to content
        </a>
        <div className="progress-bar" aria-hidden="true" />
        <div className="intro" aria-hidden="true">
          <Mark draw className="h-24 w-auto text-gold" />
          <p className="intro-word">The Craftique House</p>
        </div>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFab />
        <Motion />
      </body>
    </html>
  );
}
