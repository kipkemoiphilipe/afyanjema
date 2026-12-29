import type { Metadata } from "next";
import HireContent from "./HireContent";

export const metadata: Metadata = {
  title: "Camping Gear & Transport Hire",
  description:
    "Hire tents, sleeping bags, backpacks, safari Land Cruisers, vans, minibuses and training equipment. Request a rate from Afya Njema Adventures.",
  alternates: {
    canonical: "/hire",
  },
};

export default function Page() {
  return <HireContent />;
}
