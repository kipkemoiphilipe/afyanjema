"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { fadeUp, stagger, textTransition, viewport } from "@/lib/animations";

// TODO: confirm trips, difficulty and duration with the client
const trips = [
  {
    name: "Karura Forest Walk & Bootcamp",
    type: "Hiking",
    level: "Easy",
    duration: "Half day",
    image: "/Adventures/karura.png",
  },
  {
    name: "Mt Longonot Hike",
    type: "Hiking",
    level: "Moderate",
    duration: "1 day",
    image: "/Adventures/longonot.png",
  },
  {
    name: "Suswa Hike & Camp",
    type: "Camping",
    level: "Moderate",
    duration: "2 days",
    image: "/Adventures/suswa.png",
  },
  {
    name: "Mt Kenya Expedition",
    type: "Hiking",
    level: "Challenging",
    duration: "Multi-day",
    image: "/Adventures/mt-kenya.png",
  },
  {
    name: "Water Rafting",
    type: "Water",
    level: "Moderate",
    duration: "1 day",
    image: "/Adventures/rafting.png",
  },
  {
    name: "Kayaking",
    type: "Water",
    level: "Easy",
    duration: "Half day",
    image: "/Adventures/kayakingg.png",
  },
];

const filters = ["All", "Hiking", "Camping", "Water"];

const AdventuresPage = () => {
  const [filter, setFilter] = useState("All");
  const visible =
    filter === "All" ? trips : trips.filter((t) => t.type === filter);

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-white font-poppins">
        {/* Banner */}
        <section className="relative flex min-h-[60vh] items-center justify-center px-5 pt-20 text-center">
          <Image
            src="/Adventures/banner.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-font-primary/60" />
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className="relative max-w-3xl">
            <motion.p
              variants={fadeUp}
              transition={textTransition}
              className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
              Adventures
            </motion.p>
            <motion.h1
              variants={fadeUp}
              transition={textTransition}
              className="mt-4 font-montserrat text-4xl font-light tracking-tight text-accent md:text-6xl">
              Step outside.{" "}
              <span className="font-semibold text-primary">Go further.</span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              transition={textTransition}
              className="mt-5 font-light text-accent/90">
              Hikes, camping and water activities for individuals, families and
              teams.
            </motion.p>
          </motion.div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
                className={`rounded-full px-5 py-2 text-sm font-light transition-colors hover:cursor-pointer ${
                  filter === item
                    ? "bg-secondary text-accent"
                    : "bg-primary/40 text-font-primary"
                }`}>
                {item}
              </button>
            ))}
          </div>

          {/* Trips */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((trip) => (
              <motion.article
                key={trip.name}
                initial="hidden"
                whileInView="show"
                viewport={viewport}
                variants={fadeUp}
                transition={textTransition}
                className="group overflow-hidden rounded-2xl border border-primary">
                <div className="relative aspect-[4/3] overflow-hidden bg-primary/40">
                  <Image
                    src={trip.image}
                    alt={trip.name}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-light text-secondary">
                    {trip.level} · {trip.duration}
                  </p>
                  <h2 className="mt-2 font-montserrat text-lg font-medium text-font-primary">
                    {trip.name}
                  </h2>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="text-sm font-light text-font-primary/70">
                      Price on request
                    </span>
                    <Link
                      href="/contact-us"
                      aria-label={`Book ${trip.name}`}
                      className="group mt-8 inline-flex items-center gap-2 rounded-full border border-secondary px-7 py-3 text-sm font-light text-secondary transition-colors duration-300 hover:bg-secondary hover:text-accent">
                      Book Trip
                      <span
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Gear hire */}
          <div className="mt-14 flex flex-col items-center gap-4 rounded-2xl bg-primary/30 p-8 text-center">
            <h2 className="font-montserrat text-2xl font-light text-font-primary">
              Need{" "}
              <span className="font-semibold text-secondary">
                camping gear?
              </span>
            </h2>
            <Link
              href="/hire#camping"
              className="rounded-full border border-secondary px-7 py-3 text-sm font-light text-secondary transition-colors hover:bg-secondary hover:text-accent">
              See Gear for Hire
            </Link>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
};

export default AdventuresPage;
