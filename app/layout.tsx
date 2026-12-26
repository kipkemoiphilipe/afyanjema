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

// TODO: replace with the client's confirmed domain
const siteUrl = "https://afyanjema.co.ke";
const siteName = "Afya Njema";
const title = "Afya Njema | Hiking, Camping, Tours & Fitness in East Africa";
const description =
  "Hiking, camping, tours, local guides, team building, bootcamps and gym training in East Africa, plus camping gear, tourist transport and training equipment for hire.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${siteName}`,
  },
  description,
  keywords: [
    "Afya Njema",
    "hiking in East Africa",
    "camping in East Africa",
    "tours and travel East Africa",
    "local tour guides",
    "tourist transport hire",
    "camping gear hire Nairobi",
    "team building Kenya",
    "fitness bootcamps Nairobi",
    "gym training",
    "corporate wellness Kenya",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Afya Njema - Hiking, camping, tours and fitness in East Africa",
      },
    ],
    locale: "en_KE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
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
        <Preloader />
        <HeaderContainer />
        <main className="flex-1 bg-white">
          {children}
          <ScrollToTop />
        </main>
        <FooterContainer />
      </body>
    </html>
  );
}
