import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-roboto-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://feblindsglobal.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "FEBlinds Global | B2B Window Coverings Manufacturer",
    template: "%s | FEBlinds Global",
  },
  description:
    "FEBlinds Global is a B2B window coverings manufacturer founded in 2004, serving developers, builders, designers, dealers, and wholesalers in the United States and Australia.",
  keywords: [
    "window coverings manufacturer",
    "roller blinds",
    "zebra blinds",
    "cellular shades",
    "motorized blinds",
    "B2B blinds supplier",
    "China blinds factory",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "FEBlinds Global",
    description: "B2B window coverings manufacturer with 20+ years of manufacturing expertise.",
    url: siteUrl,
    siteName: "FEBlinds Global",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "FEBlinds Global manufacturing and window coverings",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FEBlinds Global",
    description: "B2B window coverings manufacturer for global project and trade partners.",
    images: ["/og-image.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${robotoMono.variable}`}>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
