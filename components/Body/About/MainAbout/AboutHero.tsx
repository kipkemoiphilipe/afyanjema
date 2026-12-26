"use client";

import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";
import {
  fadeUp,
  imageReveal,
  stagger,
  textTransition,
  viewport,
} from "@/lib/animations";

const AboutHero = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section className="mx-auto w-full max-w-7xl bg-white px-5 pb-16 pt-28">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          variants={stagger}
          className="mx-auto max-w-3xl text-center">
          <motion.p
            variants={fadeUp}
            transition={textTransition}
            className="text-xs font-medium uppercase tracking-[0.3em] text-secondary">
            About Us
          </motion.p>
          <motion.h1
            variants={fadeUp}
            transition={textTransition}
            className="mt-3 font-montserrat text-3xl font-light leading-tight tracking-tight text-font-primary sm:text-4xl xl:text-5xl">
            Wellness in its{" "}
            <span className="font-semibold text-secondary">entirety.</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            transition={textTransition}
            className="mt-5 font-poppins text-base font-light leading-relaxed text-font-primary/80">
            Afya Njema Fitness and Consultant Limited provides practical
            solutions that help people stay healthy and active, from workplace
            wellness and fitness to the adventures that take you outdoors.
          </motion.p>
        </motion.div>

        {/* Wide photo */}
        <div className="relative mt-10 h-64 w-full overflow-hidden rounded-2xl sm:h-80 md:h-105">
          <motion.div className="absolute inset-0" {...imageReveal}>
            <Image
              src="/About/about-hero.png"
              alt="The Afya Njema team on an outdoor activity"
              fill
              priority
              sizes="(min-width: 1280px) 1240px, 100vw"
              className="object-cover"
            />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default AboutHero;
