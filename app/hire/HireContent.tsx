"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { fadeUp, stagger, textTransition, viewport } from "@/lib/animations";

// SAMPLE items: replace with what the client actually hires out
const categories = [
  {
    id: "camping",
    title: "Camping",
    accent: "gear.",
    items: [
      {
        name: "Camping Tent",
        text: "Weather-ready tents for small groups.",
        image: "/Hire/tent.png",
      },
      {
        name: "Sleeping Bag",
        text: "Warm and compact for overnight trips.",
        image: "/Hire/sleeping-bag.png",
      },
      {
        name: "Hiking Backpack",
        text: "Comfortable packs for day and overnight hikes.",
        image: "/Hire/backpack.png",
      },
      {
        name: "Hiking Boots",
        text: "Sturdy boots with good grip for rough trails.",
        image: "/Hire/hiking-boots.png",
      },
    ],
  },
  {
    id: "transport",
    title: "Tourist",
    accent: "transport.",
    items: [
      {
        name: "Safari Land Cruiser",
        text: "Built for game drives and rough roads.",
        image: "/Hire/land-cruiser.png",
      },
      {
        name: "Tour Van",
        text: "A practical choice for families and small groups.",
        image: "/Hire/van.png",
      },
      {
        name: "Minibus",
        text: "Room for team outings and larger parties.",
        image: "/Hire/minibus.png",
      },
    ],
  },
  {
    id: "equipment",
    title: "Training",
    accent: "equipment.",
    items: [
      {
        name: "Weights Set",
        text: "Dumbbells and weights for strength sessions.",
        image: "/Hire/weights.png",
      },
      {
        name: "Exercise Mats",
        text: "For floor work, stretching and group classes.",
        image: "/Hire/mats.png",
      },
      {
        name: "Swiss Balls",
        text: "For core training and active sitting.",
        image: "/Hire/swiss-ball.png",
      },
    ],
  },
];

const reveal = {
  initial: "hidden",
  whileInView: "show",
  viewport,
  variants: stagger,
} as const;
const item = { variants: fadeUp, transition: textTransition };

const HireLink = ({ label, about }: { label: string; about: string }) => (
  <Link
    href="/contact-us"
    aria-label={`${label}: ${about}`}
    className="group/link mt-4 inline-flex   items-center gap-2 rounded-full border border-secondary px-7 py-2 text-sm font-light text-secondary transition-colors duration-300 hover:bg-secondary hover:text-accent">
    {label}
    <span
      aria-hidden="true"
      className="transition-transform group-hover/link:translate-x-1">
      →
    </span>
  </Link>
);

const HirePage = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-white font-poppins">
        {/* Banner */}
        <section className="relative flex min-h-[60vh] items-center justify-center px-5 pt-20 text-center">
          <Image
            src="/Hire/banner.png"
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
              Hire
            </motion.p>
            <motion.h1
              {...item}
              className="mt-4 font-montserrat text-4xl font-light tracking-tight text-accent md:text-6xl">
              Travel light.{" "}
              <span className="font-semibold text-primary">
                Hire what you need.
              </span>
            </motion.h1>
            <motion.p {...item} className="mt-5 font-light text-accent/90">
              Camping gear, tourist transport and training equipment.
            </motion.p>
          </motion.div>
        </section>

        {categories.map((category, index) => (
          <section
            key={category.id}
            id={category.id}
            className={`scroll-mt-20 mx-auto max-w-7xl py-16 ${index % 2 ? "bg-primary/30" : "bg-white"}`}>
            <div className="mx-auto max-w-7xl px-5">
              <h2 className="font-montserrat text-3xl font-light tracking-tight text-font-primary md:text-4xl">
                {category.title}{" "}
                <span className="font-semibold text-secondary">
                  {category.accent}
                </span>
              </h2>
              <div
                className={`mt-10 grid gap-6 sm:grid-cols-2 ${category.items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
                {category.items.map((product) => (
                  <motion.article
                    key={product.name}
                    {...item}
                    initial="hidden"
                    whileInView="show"
                    viewport={viewport}
                    className="group rounded-2xl bg-white p-3 ring-1 ring-primary">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-primary/40">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                      />
                    </div>
                    <div className="p-3">
                      <h3 className="font-montserrat text-lg font-medium text-font-primary">
                        {product.name}
                      </h3>
                      <p className="mt-1 text-sm font-light text-font-primary/70">
                        {product.text}
                      </p>
                      <p className="mt-3 text-sm font-light text-secondary">
                        Rate on request
                      </p>
                      <HireLink label="Request to Hire" about={product.name} />
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>
        ))}

        {/* Help */}
        <section className="px-5 py-16 text-center">
          <motion.div {...reveal}>
            <motion.h2
              {...item}
              className="font-montserrat text-2xl font-light text-font-primary md:text-3xl">
              Not sure what{" "}
              <span className="font-semibold text-secondary">you need?</span>
            </motion.h2>
            <motion.div {...item} className="mt-2">
              <HireLink label="Ask Us" about="help choosing hire items" />
            </motion.div>
          </motion.div>
        </section>
      </div>
    </MotionConfig>
  );
};

export default HirePage;
