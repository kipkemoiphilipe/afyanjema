"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { RiCalendarLine, RiMapPinLine } from "react-icons/ri";
import { fadeUp, stagger, textTransition, viewport } from "@/lib/animations";

// SAMPLE EVENTS: replace with the client's confirmed dates and venues
const events = [
  {
    name: "Mt Longonot Day Hike",
    location: "Naivasha, Kenya",
    date: "2027-01-16",
    label: "16 Jan 2027",
    tag: "Hiking",
    href: "/adventures",
    image: "/Events/mtlongonot.png",
  },
  {
    name: "Karura Bootcamp",
    location: "Nairobi, Kenya",
    date: "2027-01-30",
    label: "30 Jan 2027",
    tag: "Bootcamp",
    href: "/fitness-and-team-building",
    image: "/Events/karura.png",
  },
  {
    name: "Suswa Camping Trip",
    location: "Mt Suswa, Kenya",
    date: "2027-02-13",
    label: "13 Feb 2027",
    tag: "Camping",
    href: "/adventures",
    image: "/Events/suswa.png",
  },
  {
    name: "Team Building Day",
    location: "Naivasha, Kenya",
    date: "2027-02-27",
    label: "27 Feb 2027",
    tag: "Team Building",
    href: "/fitness-and-team-building#team-building",
    image: "/Events/team.png",
  },
  {
    name: "Mt Kenya Expedition",
    location: "Mt Kenya",
    date: "2027-03-13",
    label: "13 Mar 2027",
    tag: "Adventure",
    href: "/adventures",
    image: "/Events/mt-kenya.png",
  },
  {
    name: "Mount Kilimanjaro Trek",
    location: "Kilimanjaro, Tanzania",
    date: "2027-03-27",
    label: "27 Mar 2027",
    tag: "Adventure",
    href: "/adventures",
    image: "/Events/kilimanjaro.png",
  },
];

const PER_PAGE = 3;
const pageCount = Math.ceil(events.length / PER_PAGE);

const UpcomingEvents = () => {
  const [page, setPage] = useState(0);
  const visible = events.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

  return (
    <MotionConfig reducedMotion="user">
      <section id="events" className="w-full scroll-mt-24py-16">
        <div className="mx-auto w-full max-w-7xl px-5 py-4  bg-primary/30 ">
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
              Upcoming Events
            </motion.p>
            <motion.h2
              variants={fadeUp}
              transition={textTransition}
              className="mt-3 font-montserrat text-3xl font-light tracking-tight text-font-primary md:text-4xl">
              Join our next{" "}
              <span className="font-semibold text-secondary">experience.</span>
            </motion.h2>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((event) => (
              <motion.article
                key={event.name}
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, amount: 0.2 }}
                variants={fadeUp}
                transition={textTransition}
                className="group flex flex-col rounded-2xl bg-white p-3 font-poppins">
                <div className="relative aspect-[5/4] overflow-hidden rounded-xl bg-primary/40">
                  <Image
                    src={event.image}
                    alt={event.name}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-white px-3 py-1 text-xs font-light text-font-primary">
                    {event.tag}
                  </span>
                </div>

                <p className="mt-4 flex items-center gap-1.5 text-xs font-light text-font-primary/70">
                  <RiMapPinLine
                    className="size-4 text-secondary"
                    aria-hidden="true"
                  />
                  {event.location}
                </p>
                <h3 className="mt-1 font-montserrat text-lg font-medium text-font-primary">
                  {event.name}
                </h3>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <time
                    dateTime={event.date}
                    className="flex items-center gap-1.5 text-sm text-font-primary">
                    <RiCalendarLine
                      className="size-4 text-secondary"
                      aria-hidden="true"
                    />
                    {event.label}
                  </time>

                  <Link
                    href={event.href}
                    aria-label={`View more about ${event.name}`}
                    className="group mt-8 inline-flex items-center gap-2 rounded-full border border-secondary px-7 py-3 text-sm font-light text-secondary transition-colors duration-300 hover:bg-secondary hover:text-accent">
                    Details
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Pagination */}
          {pageCount > 1 && (
            <nav
              aria-label="Events pages"
              className="mt-8 flex items-center justify-center gap-2 font-poppins text-sm font-light">
              <button
                type="button"
                onClick={() => setPage(page - 1)}
                disabled={page === 0}
                aria-label="Previous page"
                className="size-9 rounded-full bg-white text-secondary enabled:hover:cursor-pointer disabled:opacity-40">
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
                className="size-9 rounded-full bg-white text-secondary enabled:hover:cursor-pointer disabled:opacity-40">
                →
              </button>
            </nav>
          )}
        </div>
      </section>
    </MotionConfig>
  );
};

export default UpcomingEvents;
