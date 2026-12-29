import type { Metadata } from "next";
import ToursContent from "./ToursContent";

export const metadata: Metadata = {
  title: "East Africa Tours & Safaris",
  description:
    "Explore Maasai Mara, Amboseli, Serengeti, Zanzibar and Diani with local guides and tourist transport. Request a quote from Afya Njema Adventures.",
  alternates: {
    canonical: "/tours-and-travel",
  },
};

export default function Page() {
  return <ToursContent />;
}
