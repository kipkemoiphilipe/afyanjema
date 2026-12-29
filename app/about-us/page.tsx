import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Where wellness meets adventure. Meet Afya Njema, helping people and teams in East Africa and beyond stay healthy, active and connected.",
  alternates: {
    canonical: "/about-us",
  },
};

export default function Page() {
  return <AboutContent />;
}
