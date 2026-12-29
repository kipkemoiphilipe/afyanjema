"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import {
  RiCompass3Line,
  RiMapPinLine,
  RiRouteLine,
  RiTranslate2,
} from "react-icons/ri";
import { fadeUp, stagger, textTransition, viewport } from "@/lib/animations";

// SAMPLE destinations: replace with the client's real tour packages
const tours = [
  {
    name: "Maasai Mara Safari",
    country: "Kenya",
    text: "Game drives across open savannah.",
    image: "/Tours/mara.png",
  },
  {
    name: "Amboseli Getaway",
    country: "Kenya",
    text: "Elephants with views of Kilimanjaro.",
    image: "/Tours/amboseli.png",
  },
  {
    name: "Lake Naivasha Day Trip",
    country: "Kenya",
    text: "Boat rides and lakeside walks.",
    image: "/Tours/naivasha.png",
  },
  {
    name: "Diani Beach Escape",
    country: "Kenya",
    text: "White sand and warm ocean.",
    image: "/Tours/diani.png",
  },
  {
    name: "Serengeti Safari",
    country: "Tanzania",
    text: "Wide plains rich in wildlife.",
    image: "/Tours/serengeti.png",
  },
  {
    name: "Zanzibar Island Escape",
    country: "Tanzania",
    text: "Stone Town history and white-sand beaches.",
    image: "/Tours/zanzibar.png",
  },
];

const guidePoints = [
  {
    title: "Local Knowledge",
    text: "Guides who know the places and the people.",
    icon: RiCompass3Line,
  },
  {
    title: "Planned Routes",
    text: "Itineraries shaped around your time and interests.",
    icon: RiRouteLine,
  },
  {
    title: "On-the-ground Help",
    text: "Support with directions, language and local customs.",
    icon: RiTranslate2,
  },
];

const reveal = {
  initial: "hidden",
  whileInView: "show",
  viewport,
  variants: stagger,
} as const;

const item = { variants: fadeUp, transition: textTransition };

const button =
  "inline-block rounded-full px-7 py-3 text-sm font-light transition-opacity hover:opacity-85";

const ToursPage = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-white font-poppins">
        {/* Banner */}
        <section className="relative flex min-h-[60vh] items-center justify-center px-5 pt-20 text-center">
          <Image
            src="/Tours/banna.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-font-primary/60" />
          <motion.div {...reveal} className="relative max-w-3xl">
            <motion.p
              {...item}
              className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
              Tours &amp; Travel
            </motion.p>
            <motion.h1
              {...item}
              className="mt-4 font-montserrat text-4xl font-light tracking-tight text-accent md:text-6xl">
              Discover{" "}
              <span className="font-semibold text-primary">East Africa.</span>
            </motion.h1>
            <motion.p
              {...item}
              className="mt-5 font-light leading-relaxed text-accent/90">
              Move, unwind and connect. Our tours, local guides and tourist
              transport make travel part of your wellness.
            </motion.p>
          </motion.div>
        </section>

        {/* Destinations */}
        <section className="mx-auto max-w-7xl px-5 py-16">
          <h2 className="font-montserrat text-3xl font-light tracking-tight text-font-primary md:text-4xl">
            Our Top{" "}
            <span className="font-semibold text-secondary">destinations.</span>
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tours.map((tour) => (
              <motion.article
                key={tour.name}
                {...item}
                initial="hidden"
                whileInView="show"
                viewport={viewport}
                className="group">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-primary/40">
                  <Image
                    src={tour.image}
                    alt={tour.name}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <p className="mt-4 flex items-center gap-1.5 text-xs font-light text-font-primary/70">
                  <RiMapPinLine
                    className="size-4 text-secondary"
                    aria-hidden="true"
                  />
                  {tour.country}
                </p>
                <h3 className="mt-1 font-montserrat text-lg font-medium text-font-primary">
                  {tour.name}
                </h3>
                <p className="mt-1 text-sm font-light text-font-primary/70">
                  {tour.text}
                </p>
                <Link
                  href="/contact-us"
                  aria-label={`Get a quote for ${tour.name}`}
                  className="mt-3 inline-block text-sm font-medium text-secondary">
                  Request a Quote →
                </Link>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Local guides */}
        <section className="bg-primary/30 py-16 mx-auto max-w-7xl">
          <motion.div {...reveal} className="mx-auto max-w-7xl px-5">
            <motion.h2
              {...item}
              className="text-center font-montserrat text-3xl font-light text-font-primary">
              Local guide{" "}
              <span className="font-semibold text-secondary">assistance.</span>
            </motion.h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {guidePoints.map(({ title, text, icon: Icon }) => (
                <motion.div
                  key={title}
                  {...item}
                  className="rounded-2xl bg-white p-7">
                  <Icon className="size-7 text-secondary" aria-hidden="true" />
                  <h3 className="mt-4 font-montserrat text-lg font-medium text-font-primary">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm font-light text-font-primary/70">
                    {text}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Transport */}
        <section className="bg-secondary px-5 py-16 text-center mx-auto max-w-7xl">
          <motion.div {...reveal} className="mx-auto max-w-2xl">
            <motion.h2
              {...item}
              className="font-montserrat text-3xl font-light text-accent">
              Need{" "}
              <span className="font-semibold text-primary">
                tourist transport?
              </span>
            </motion.h2>
            <motion.p {...item} className="mt-4 font-light text-primary">
              Hire transport for airport transfers, tours and group outings.
            </motion.p>
            <motion.div
              {...item}
              className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/hire#transport"
                className={`${button} bg-primary text-font-primary`}>
                See Vehicles
              </Link>
              <Link
                href="/contact-us"
                className={`${button} border border-primary text-primary`}>
                Plan My Tour
              </Link>
            </motion.div>
          </motion.div>
        </section>
      </div>
    </MotionConfig>
  );
};

export default ToursPage;
