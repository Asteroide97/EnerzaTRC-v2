import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Poppins } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { StickyMobileCTA } from "@/components/layout/sticky-mobile-cta";
import { LocalBusinessSchema } from "@/components/common/local-business-schema";
import { SiteAnalytics } from "@/components/common/site-analytics";
import { WhatsAppFloatingButton } from "@/components/common/whatsapp-floating-button";
import { businessConfig } from "@/config/business";
import "@/app/globals.css";

const mainFont = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL(businessConfig.domain),
  verification: {
    other: { "msvalidate.01": "7932A1C01B07588119D476506E62EED0" },
  },
  title: businessConfig.defaultSeo.defaultTitle,
  description: businessConfig.defaultSeo.defaultDescription,
  icons: {
    icon: "/images/brand/enerza-favicon-512.png",
    apple: "/images/brand/enerza-icon-oficial-transparente.png",
    shortcut: "/images/brand/enerza-favicon-512.png",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: businessConfig.domain,
    siteName: businessConfig.businessName,
    title: businessConfig.defaultSeo.defaultTitle,
    description: businessConfig.defaultSeo.defaultDescription,
    images: [
      {
        url: "/images/brand/enerza-logo-oficial-cropped.jpg",
        alt: businessConfig.businessName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: businessConfig.defaultSeo.defaultTitle,
    description: businessConfig.defaultSeo.defaultDescription,
    images: ["/images/brand/enerza-logo-oficial-cropped.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B172A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="es-MX">
      <body className={`${mainFont.variable} min-h-screen`}>
        <LocalBusinessSchema />
        <SiteAnalytics />
        <Header />
        <main className="pb-24 md:pb-0">{children}</main>
        <Footer />
        <StickyMobileCTA />
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}
