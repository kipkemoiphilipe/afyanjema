"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import {
  fadeUp,
  imageReveal,
  stagger,
  textTransition,
  viewport,
} from "@/lib/animations";

const pillars = [
  {
    title: "Fun",
    text: "Team building, departmental tournaments, sports days and group activities.",
  },
  {
    title: "Fitness",
    text: "Gym training, boot camps, body composition and posture tests, and workplace wellness.",
  },
  {
    title: "Adventure",
    text: "Hikes, camping and tours with local guides, including Karura, Mt Longonot and Suswa.",
  },
];

const About = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="about"
        className="mx-auto flex w-full max-w-7xl scroll-mt-20 flex-col bg-white px-5 py-16 md:flex-row-reverse md:items-center">
        {/* Text: right side on desktop */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          variants={stagger}
          className="w-full md:w-1/2 md:pl-10">
          <motion.p
            variants={fadeUp}
            transition={textTransition}
            className="text-sm font-medium uppercase tracking-[0.3em] text-secondary">
            About Us
          </motion.p>

          <motion.h2
            variants={fadeUp}
            transition={textTransition}
            className="mt-3 font-montserrat text-3xl font-light tracking-tight text-font-primary md:text-4xl">
            Wellness that gets you{" "}
            <span className="font-semibold text-secondary">moving.</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            transition={textTransition}
            className="mt-5 max-w-xl font-poppins text-base font-light leading-relaxed text-font-primary/80">
            Afya Njema Fitness and Consultant Limited offers practical wellness
            solutions for individuals, families and workplaces. We help people
            stay active, healthy and connected, in the gym, at the office and
            outdoors.
          </motion.p>

          <ul className="mt-8 space-y-4">
            {pillars.map(({ title, text }) => (
              <motion.li
                key={title}
                variants={fadeUp}
                transition={textTransition}
                className="border-l border-secondary pl-4 font-poppins">
                <h3 className="text-base font-medium text-secondary">
                  {title}
                </h3>
                <p className="text-sm font-light leading-relaxed text-font-primary/80">
                  {text}
                </p>
              </motion.li>
            ))}
          </ul>

          <motion.div variants={fadeUp} transition={textTransition}>
            <Link
              href="/about-us"
              className="group mt-8 inline-flex items-center gap-2 rounded-full border border-secondary px-7 py-3 text-sm font-light text-secondary transition-colors duration-300 hover:bg-secondary hover:text-accent">
              More About Us
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </motion.div>
        </motion.div>

        {/* Image: below the text on mobile, left side on desktop */}
        <div className="relative mt-10 h-80 w-full overflow-hidden rounded-2xl md:mt-0 md:h-140 md:w-1/2 md:rounded-none">
          <motion.div className="absolute inset-0" {...imageReveal}>
            <Image
              src="/About/about.png"
              alt="Afya Njema members enjoying an outdoor activity"
              fill
              sizes="(min-width: 1280px) 620px, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default About;
