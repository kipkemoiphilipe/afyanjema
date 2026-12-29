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

const HeroMain = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="home"
        className="mx-auto flex w-full max-w-7xl scroll-mt-24 flex-col bg-white px-5 py-26 md:flex-row md:items-center">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          variants={stagger}
          className="w-full font-poppins md:w-2/5 md:pr-5">
          <motion.h1
            variants={fadeUp}
            transition={textTransition}
            className="font-montserrat text-3xl font-light leading-tight tracking-tight text-font-primary sm:text-4xl xl:text-5xl">
            Fitness, Fun &amp; Adventure,
            <br />
            <span className="font-semibold text-secondary">
              above sea level.
            </span>
          </motion.h1>

          {/* Mobile image: between the heading and paragraph */}
          <div className="relative mt-5 h-64 w-full overflow-hidden rounded-2xl sm:h-80 md:hidden">
            <motion.div className="absolute inset-0" {...imageReveal}>
              <Image
                src="/Hero/herob.png"
                alt="A hiker looking out over a scenic landscape in East Africa"
                fill
                priority
                sizes="(min-width: 768px) 1px, 100vw"
                className="object-cover object-right"
              />
            </motion.div>
          </div>

          <motion.p
            variants={fadeUp}
            transition={textTransition}
            className="mt-6 max-w-md text-base font-light leading-relaxed text-font-primary/80">
            Join our guided hiking adventures, plan a team building day with
            your colleagues, or discover new places through our tours and travel
            services, with local guide assistance across East Africa and beyond.
          </motion.p>

          <motion.div variants={fadeUp} transition={textTransition}>
            <Link
              href="/adventures"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-3 text-sm font-light text-accent transition-all duration-300 hover:pr-9">
              Explore Adventures
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </motion.div>
        </motion.div>

        {/* Desktop image: right column, sets the hero height */}
        <div className="relative hidden overflow-hidden md:block md:h-130 md:w-3/5">
          <motion.div className="absolute inset-0" {...imageReveal}>
            <Image
              src="/Hero/herob.png"
              alt="A hiker looking out over a scenic landscape in East Africa"
              fill
              priority
              sizes="(min-width: 1280px) 768px, (min-width: 768px) 60vw, 1px"
              className="object-cover object-right"
            />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default HeroMain;
