import type { Metadata } from "next";
import About from "@/components/Body/About/About";
// import FeaturedProjects from "@/components/Body/Featured/FeaturedProjects";
import HeroMain from "@/components/Body/Hero/HeroMain";
import PastExperiences from "@/components/Body/PastExperiences/PastExperience";
import Reviews from "@/components/Body/Review/Reviews";
import Services from "@/components/Body/Services/Services";
import UpcomingEvents from "@/components/Body/UpcommingEvents/UpcommingEvents";
import WhyChooseUs from "@/components/Body/WhyUs/WhyChooseUs";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Afya Njema Adventures",
  url: "https://afyanjemaadventures.com",
  image: "https://afyanjemaadventures.com/og-image.png",
  telephone: "+254725686129",
  email: "info@afyanjemaadventures.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  areaServed: "East Africa",
};

export default function Home() {
  return (
    <div className="maincontainer flex min-h-screen w-full flex-col items-center justify-center  ">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />
      <HeroMain />
      <About />
      <Services />
      <PastExperiences />
      <UpcomingEvents />
      <WhyChooseUs />
      <Reviews />
    </div>
  );
}
