import type { Metadata } from "next";
import {
  Geist,
  Plus_Jakarta_Sans,
  Poppins,
  Montserrat,
} from "next/font/google";

import "./globals.css";
import HeaderContainer from "@/components/Header/HeaderContainer";
import ScrollToTop from "@/components/utils/ScrollToTop";
import FooterContainer from "@/components/Footer/FooterContainer";
import Preloader from "@/components/Preloader/Preloader";
import { GoogleAnalytics } from "@next/third-parties/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-jakarta",
});
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-poppins",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const siteUrl = "https://afyanjemaadventures.com";
const siteName = "Afya Njema Adventures";
const title =
  "Afya Njema Adventures | Hiking & Fitness in East Africa & Beyond";
const description =
  "Hiking, camping, tours, team building and fitness in East Africa and beyond with Afya Njema. Local guides, bootcamps, transport and gear hire.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${siteName}`,
  },
  description,
  openGraph: {
    siteName,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Afya Njema Adventures - Hiking, camping, tours and fitness in East Africa and beyond",
      },
    ],
    locale: "en_KE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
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
      className={`${geistSans.variable} ${jakarta.variable} ${poppins.variable} ${montserrat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Afya Njema Adventures",
              url: siteUrl,
              telephone: "+254725686129",
              areaServed: ["East Africa", "Kenya", "Tanzania"],
              address: {
                "@type": "PostalAddress",
                addressLocality: "Nairobi",
                addressCountry: "KE",
              },
              sameAs: [
                "https://www.facebook.com/afyanjemaadventures/",
                "https://www.instagram.com/afyanjemaadventures/",
                "https://www.linkedin.com/company/afyanjemaadventures/",
                "https://x.com/afyanjemaa",
                "https://www.pinterest.com/afyanjemaadventures/",
              ],
            }),
          }}
        />
        <Preloader />
        <HeaderContainer />
        <main className="flex-1 bg-white">
          {children}
          <ScrollToTop />
        </main>
        <FooterContainer />
      </body>
      <GoogleAnalytics gaId="G-5Q1ZPP9DK4" />
    </html>
  );
}
