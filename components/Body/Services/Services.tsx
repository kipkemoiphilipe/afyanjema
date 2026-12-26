"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { FaCampground, FaDumbbell, FaHiking, FaRoute } from "react-icons/fa";
import { RiHeartPulseLine, RiTeamLine } from "react-icons/ri";
import { fadeUp, stagger, textTransition, viewport } from "@/lib/animations";

const services = [
  {
    title: "Hiking & Camping",
    text: "Guided hikes, camping trips and excursions for every level.",
    href: "/adventures",
    image: "/Services/hiking.png",
    icon: FaHiking,
  },
  {
    title: "Tours & Travel",
    text: "Discover East Africa with tour packages and local guide assistance.",
    href: "/tours-and-travel",
    image: "/Services/tours.png",
    icon: FaRoute,
  },
  {
    title: "Gym Training & Bootcamps",
    text: "Instructor-led workouts, indoors and out, to build your fitness.",
    href: "/fitness-and-team-building",
    image: "/Services/fitness.png",
    icon: FaDumbbell,
  },
  {
    title: "Team Building",
    text: "Activities and tournaments that bring colleagues closer together.",
    href: "/fitness-and-team-building#team-building",
    image: "/Services/team-building.png",
    icon: RiTeamLine,
  },
  {
    title: "Corporate Wellness",
    text: "Body composition tests, posture checks and workplace programmes.",
    href: "/fitness-and-team-building#corporate-wellness",
    image: "/Services/wellness.png",
    icon: RiHeartPulseLine,
  },
  {
    title: "Gear & Transport Hire",
    text: "Camping gear, tourist vehicles and training equipment for hire.",
    href: "/hire",
    image: "/Services/gear.png",
    icon: FaCampground,
  },
];

const Services = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="what-we-do"
        className="mx-auto w-full max-w-7xl scroll-mt-24 bg-white px-5 py-16">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          variants={stagger}
          className="mb-10">
          <motion.p
            variants={fadeUp}
            transition={textTransition}
            className="text-xs font-medium uppercase tracking-[0.3em] text-secondary">
            What We Do
          </motion.p>
          <motion.h2
            variants={fadeUp}
            transition={textTransition}
            className="mt-3 font-montserrat text-3xl font-light tracking-tight text-font-primary md:text-4xl">
            Fun, Fitness and{" "}
            <span className="font-semibold text-secondary">Adventure.</span>
          </motion.h2>
        </motion.div>

        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, text, href, image, icon: Icon }) => (
            // Each card animates as it scrolls into view
            <motion.div
              key={title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0.2 }}
              variants={fadeUp}
              transition={textTransition}>
              <Link href={href} className="group block">
                <div className="relative">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-primary/40">
                    <Image
                      src={image}
                      alt={title}
                      fill
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </div>
                  {/* Badge overlapping the image edge */}
                  <span className="absolute -bottom-4 left-0 flex size-12 md:size-15 items-center justify-center rounded-tr-2xl md:rounded-tr-3xl bg-white text-secondary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-8 border-l border-secondary/40 pl-4 font-poppins flex flex-col">
                  <h3 className="font-montserrat text-lg font-medium text-font-primary transition-colors group-hover:text-secondary">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-font-primary/70">
                    {text}
                  </p>
                  <span className="mt-4 inline-flex self-end items-center gap-2 text-sm font-thin text-secondary">
                    Learn more
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </MotionConfig>
  );
};

export default Services;
