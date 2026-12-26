"use client";

import { MotionConfig, motion } from "framer-motion";
import {
  RiChatSmile3Line,
  RiHeartPulseLine,
  RiLineChartLine,
  RiUserStarLine,
} from "react-icons/ri";
import { fadeUp, stagger, textTransition, viewport } from "@/lib/animations";

// TODO: confirm each point with the client
const reasons = [
  {
    title: "Experienced Instructors",
    text: "Trainers who keep their skills current with regular refresher training.",
    icon: RiUserStarLine,
  },
  {
    title: "Personal Follow-up",
    text: "Programmes built around your goals, with progress tracking.",
    icon: RiLineChartLine,
  },
  {
    title: "Whole-person Wellness",
    text: "Fitness, health checks and outdoor activities in one place.",
    icon: RiHeartPulseLine,
  },
  {
    title: "Always Reachable",
    text: "An approachable team that welcomes your feedback.",
    icon: RiChatSmile3Line,
  },
];

const WhyChooseUs = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section id="why-us" className="w-full scroll-mt-24 bg-white py-16">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          variants={stagger}
          className="mx-auto w-full max-w-7xl px-5">
          <motion.p
            variants={fadeUp}
            transition={textTransition}
            className="text-xs font-medium uppercase tracking-[0.3em] text-secondary">
            Why Choose Us
          </motion.p>
          <motion.h2
            variants={fadeUp}
            transition={textTransition}
            className="mt-3 font-montserrat text-3xl font-light tracking-tight text-font-primary md:text-4xl">
            With you at{" "}
            <span className="font-semibold text-secondary">every step.</span>
          </motion.h2>

          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map(({ title, text, icon: Icon }) => (
              <motion.li
                key={title}
                variants={fadeUp}
                transition={textTransition}
                className="border-t border-secondary/20 pt-6 font-poppins">
                <Icon className="size-7 text-secondary" aria-hidden="true" />
                <h3 className="mt-4 font-montserrat text-base font-medium text-font-primary">
                  {title}
                </h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-font-primary/70">
                  {text}
                </p>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </section>
    </MotionConfig>
  );
};

export default WhyChooseUs;
