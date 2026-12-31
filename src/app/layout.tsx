import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Gilda_Display, Jost } from "next/font/google";
import { AnnouncementBar } from "@/components/announcement-bar";
import { CartProvider } from "@/components/cart-context";
import { CartDrawer } from "@/components/cart-drawer";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd, organizationSchema, websiteSchema } from "@/components/json-ld";
import { defaultOgImage, site, siteUrl } from "@/lib/site";
import "./globals.css";

const display = Gilda_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Jost({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.auraelement.in"),
  title: {
    default: "Aura Element Perfume | Long-Lasting Apparel Perfumes India",
    template: "%s | Aura Element Perfume",
  },
  description:
    "Shop Aura Element Perfume — handcrafted, long-lasting apparel perfumes with 25% oil concentration engineered for all-day persistence on clothes. Made in India.",
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    "Aura Element Perfume",
    "Aura Element",
    "long lasting perfume",
    "parfum grade fragrance",
    "apparel perfume",
    "perfume for clothes",
    "unisex perfume India",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: site.name,
    title: "Aura Element Perfume | Long-Lasting Apparel Perfumes India",
    description:
      "Shop Aura Element Perfume — handcrafted, long-lasting apparel perfumes with 25% oil concentration engineered for all-day persistence on clothes. Made in India.",
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: "Aura Element parfum-grade fragrances",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aura Element Perfume | Long-Lasting Apparel Perfumes India",
    description:
      "Shop Aura Element Perfume — handcrafted, long-lasting apparel perfumes with 25% oil concentration engineered for all-day persistence on clothes. Made in India.",
    images: [defaultOgImage],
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
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  category: "shopping",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f1e7",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <body>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <CartProvider>
          <AnnouncementBar />
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}