import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Call or WhatsApp Afya Njema Adventures on 0725 686 129. Ask about hikes, tours, fitness, team building or gear hire. Based in Nairobi, Kenya.",
  alternates: {
    canonical: "/contact-us",
  },
};

export default function Page() {
  return <ContactContent />;
}
