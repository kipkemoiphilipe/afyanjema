"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { RiDoubleQuotesL } from "react-icons/ri";
import { fadeUp, stagger, textTransition, viewport } from "@/lib/animations";

type Review = {
  quote: string;
  name: string;
  role: string;
  service: string;
  image?: string; // e.g. "/Reviews/jane.png"
};

// Confirm each reviewer is happy to be published
const reviews: Review[] = [
  {
    quote:
      "Afya Njema is the best. If you are planning a hike, go for them, they will never disappoint. I have done several hikes with them. I really enjoyed them. They are very precise and sure in their operations.",
    name: "Boniface",
    role: "Hiker",
    service: "Hiking & Camping",
  },
  {
    quote:
      "I am proud to be part of Afya Njema Hikers! My hiking journey with Abdi and team has been an amazing experience. Beyond exploring beautiful trails and enjoying nature, I have found friendship, encouragement, good health and a wonderful sense of belonging.\nAfya Njema Hikers is more than just a hiking group; it's a family that keeps us active, motivated and connected.\nI proudly recommend Afya Njema Hikers to anyone looking for adventure, good company and a healthier lifestyle.\nKeep climbing, keep inspiring and keep making memories!",
    name: "Maggy Kariuki",
    role: "Hiker",
    service: "Hiking & Camping",
  },
  {
    quote:
      "Afya Njema, the home of fitness and outdoor activities... I've been a go back member of their hiking group and lemme tell you, it is the best. Their hospitality and their knowledge to handle clients is on another level. They treat their guides with respect and are very welcoming... So if it's about fitness, choose Afya Njema. If you're into adventures, Afya Njema got you.\nThey only choose one master... NATURE.",
    name: "Shikooh",
    role: "Guide",
    service: "Hiking & Camping",
  },
  {
    quote:
      "On the mountain I saw the beauty of God's creation, the trees, the rocks, the fresh air. It reminded me to protect nature and keep greening our land.\nNamanga taught me that when we are united, even a high mountain becomes easy.\n\nCredits to Afya Njema Adventures",
    name: "Rachel Matheka",
    role: "Hiker",
    service: "Hiking & Camping",
  },
];

const Reviews = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="reviews"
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
            Reviews
          </motion.p>
          <motion.h1
            variants={fadeUp}
            transition={textTransition}
            className="mt-3 font-montserrat text-3xl font-light tracking-tight text-font-primary md:text-4xl">
            Stories from our{" "}
            <span className="font-semibold text-secondary">community.</span>
          </motion.h1>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {reviews.map(({ quote, name, role, service, image }) => (
            <motion.figure
              key={name}
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0.2 }}
              variants={fadeUp}
              transition={textTransition}
              className="flex flex-col rounded-2xl bg-primary/30 p-7 font-poppins">
              <p className="text-xs font-light text-secondary">{service}</p>
              <RiDoubleQuotesL
                className="mt-6 size-16 text-secondary"
                aria-hidden="true"
              />
              <blockquote className="mt-4 whitespace-pre-line text-base font-light leading-relaxed text-secondary">
                {quote}
              </blockquote>

              <figcaption className="mt-auto flex items-end justify-between gap-4 pt-10">
                <div className="text-sm">
                  <p className="font-montserrat font-semibold text-secondary">
                    {name}
                  </p>
                  <p className="font-montserrat font-semibold text-secondary">
                    {role}
                  </p>
                </div>
                <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary">
                  {image ? (
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="font-montserrat text-2xl text-secondary">
                      {name.charAt(0)}
                    </span>
                  )}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/contact-us"
            className="rounded-full border border-secondary px-7 py-2 font-poppins text-sm font-light text-secondary transition-colors duration-300 hover:bg-secondary hover:text-accent">
            Share your experience
          </Link>
        </div>
      </section>
    </MotionConfig>
  );
};

export default Reviews;
