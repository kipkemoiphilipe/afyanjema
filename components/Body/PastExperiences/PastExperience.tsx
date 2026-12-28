"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { RiMapPinLine } from "react-icons/ri";
import { fadeUp, stagger, textTransition, viewport } from "@/lib/animations";

type Experience = {
  name: string;
  location?: string;
  tag: string;
  image: string;
};

const experiences: Experience[] = [
  {
    name: "Mt Kilimanjaro Hike",
    location: "Kilimanjaro, Tanzania",
    tag: "Hiking",
    image: "/Past/kilimanjaro.png",
  },
  {
    name: "Elephant Hill Hike",
    location: "Aberdare National Park, Kenya",
    tag: "Hiking",
    image: "/Past/elephant-hill.png",
  },
  {
    name: "Mt Longonot Hike",
    location: "Naivasha, Kenya",
    tag: "Hiking",
    image: "/Past/longonot.png",
  },
  {
    name: "Sagana Gorges Hike",
    location: "Murang’a County, Kenya",
    tag: "Hiking",
    image: "/Past/sagana.png",
  },
  {
    name: "EABL Team Building",
    tag: "Team Building",
    image: "/Past/eabl-team-building.png",
  },
  {
    name: "EABL Team Bootcamp",
    tag: "Bootcamp",
    image: "/Past/eabl-bootcamp.png",
  },
  {
    name: "Kikuletwa Hot Springs",
    location: "Moshi, Tanzania",
    tag: "Excursion",
    image: "/Past/kikuletwa.png",
  },
  {
    name: "Indoor Training, Vision Plaza",
    location: "Nairobi, Kenya",
    tag: "Training",
    image: "/Past/vision-plaza.png",
  },
  {
    name: "Namanga Hills Hike",
    location: "Namanga, Kenya",
    tag: "Hiking",
    image: "/Past/namanga1-hills.png",
  },
  {
    name: "Ol Donyo Orok Peak",
    location: "Namanga, Kenya",
    tag: "Hiking",
    image: "/Past/ol-donyo-orok.png",
  },
  {
    name: "Tour Guiding Experiences",
    location: "Kilimanjaro National Park, Tanzania",
    tag: "Tour Guiding",
    image: "/Past/tourguide.png",
  },
];

const PER_PAGE = 3;
const pageCount = Math.ceil(experiences.length / PER_PAGE);

const arrow =
  "size-9 rounded-full bg-white text-secondary enabled:hover:cursor-pointer disabled:opacity-40";

const PastExperiences = () => {
  const [page, setPage] = useState(0);
  const visible = experiences.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

  return (
    <MotionConfig reducedMotion="user">
      <section id="past-experiences" className="w-full scroll-mt-24 py-16">
        <div className="mx-auto w-full max-w-7xl bg-primary/30 px-5 py-8">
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
              Past Experiences
            </motion.p>
            <motion.h2
              variants={fadeUp}
              transition={textTransition}
              className="mt-3 font-montserrat text-3xl font-light tracking-tight text-font-primary md:text-4xl">
              Where we have{" "}
              <span className="font-semibold text-secondary">been.</span>
            </motion.h2>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((experience) => (
              <motion.article
                key={experience.name}
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, amount: 0.2 }}
                variants={fadeUp}
                transition={textTransition}
                className="group flex flex-col rounded-2xl bg-white p-3 font-poppins">
                <div className="relative aspect-[5/4] overflow-hidden rounded-xl bg-primary/40">
                  <Image
                    src={experience.image}
                    alt={experience.name}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-white px-3 py-1 text-xs font-light text-font-primary">
                    {experience.tag}
                  </span>
                </div>

                {experience.location && (
                  <p className="mt-4 flex items-center gap-1.5 text-xs font-light text-font-primary/70">
                    <RiMapPinLine
                      className="size-4 text-secondary"
                      aria-hidden="true"
                    />
                    {experience.location}
                  </p>
                )}
                <h3 className="mt-1 font-montserrat text-lg font-medium text-font-primary">
                  {experience.name}
                </h3>

                <div className="mt-auto pt-4">
                  <Link
                    href="/contact-us"
                    aria-label={`Plan a trip like ${experience.name}`}
                    className="group/link inline-flex items-center gap-2 rounded-full border border-secondary px-7 py-2 text-sm font-light text-secondary transition-colors duration-300 hover:bg-secondary hover:text-accent">
                    Plan a similar one
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover/link:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Pagination */}
          <nav
            aria-label="Past experiences pages"
            className="mt-8 flex items-center justify-center gap-2 font-poppins text-sm font-light">
            <button
              type="button"
              onClick={() => setPage(page - 1)}
              disabled={page === 0}
              aria-label="Previous page"
              className={arrow}>
              ←
            </button>
            {Array.from({ length: pageCount }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPage(i)}
                aria-label={`Page ${i + 1}`}
                aria-current={i === page ? "page" : undefined}
                className={`size-9 rounded-full transition-colors hover:cursor-pointer ${
                  i === page
                    ? "bg-secondary text-accent"
                    : "bg-white text-font-primary"
                }`}>
                {i + 1}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPage(page + 1)}
              disabled={page === pageCount - 1}
              aria-label="Next page"
              className={arrow}>
              →
            </button>
          </nav>
        </div>
      </section>
    </MotionConfig>
  );
};

export default PastExperiences;
