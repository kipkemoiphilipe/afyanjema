import type { Metadata } from "next";
import AdventuresContent from "./AdventuresContent";

export const metadata: Metadata = {
  title: "Hiking, Camping & Water Adventures",
  description:
    "Hike East Africa's mountains, from Longonot to Mt Kenya, Mt Kilimanjaro Mt Suswa, Mt Elgon and beyond. Camping, rafting and kayaking for individuals, families and teams.",
  alternates: {
    canonical: "/adventures",
  },
};

export default function Page() {
  return <AdventuresContent />;
}
