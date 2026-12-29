import type { Metadata } from "next";
import FitnessContent from "./FitnessContent";

export const metadata: Metadata = {
  title: "Fitness, Bootcamps & Team Building",
  description:
    "Gym training, bootcamps, martial arts, kids' fitness, team building and corporate wellness to help people and teams get stronger and closer.",
  alternates: {
    canonical: "/fitness-and-team-building",
  },
};

export default function Page() {
  return <FitnessContent />;
}
