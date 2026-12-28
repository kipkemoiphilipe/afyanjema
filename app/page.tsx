import About from "@/components/Body/About/About";
// import FeaturedProjects from "@/components/Body/Featured/FeaturedProjects";
import HeroMain from "@/components/Body/Hero/HeroMain";
import PastExperiences from "@/components/Body/PastExperiences/PastExperience";
import Reviews from "@/components/Body/Review/Reviews";
import Services from "@/components/Body/Services/Services";
import UpcomingEvents from "@/components/Body/UpcommingEvents/UpcommingEvents";
import WhyChooseUs from "@/components/Body/WhyUs/WhyChooseUs";
// import Team from "@/components/Body/Team/Team";
// import WhatWeDo from "@/components/Body/WhatWeDo/WhatWeDo";

export default function Home() {
  return (
    <div className="maincontainer flex min-h-screen w-full flex-col items-center justify-center  ">
      <HeroMain />
      <About />
      <Services />
      <PastExperiences />
      <UpcomingEvents />
      <WhyChooseUs />
      <Reviews />
      {/*
      <WhatWeDo />
      <FeaturedProjects />
      <Team /> */}
    </div>
  );
}
