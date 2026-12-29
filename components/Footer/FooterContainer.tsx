"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  RiFacebookCircleLine,
  RiInstagramLine,
  RiMailLine,
  RiMapPinLine,
  RiPhoneLine,
  RiWhatsappLine,
} from "react-icons/ri";
import { fadeUp, stagger, textTransition } from "@/lib/animations";

// TODO: confirm contacts and add the real social pages
const socials = [
  {
    label: "WhatsApp",
    href: "https://wa.me/254725686129",
    icon: RiWhatsappLine,
  },
  {
    label: "Facebook",
    href: "https://facebook.com/your-page",
    icon: RiFacebookCircleLine,
  },
  {
    label: "Instagram",
    href: "https://instagram.com/your-page",
    icon: RiInstagramLine,
  },
  {
    label: "Email",
    href: "mailto:info@afyanjemaadventures.com",
    icon: RiMailLine,
  },
  { label: "Phone", href: "tel:+254725686129", icon: RiPhoneLine },
];

const services = [
  { label: "Hiking & Camping", href: "/adventures" },
  { label: "Tours & Local Guides", href: "/tours-and-travel" },
  { label: "Gym Training & Bootcamps", href: "/fitness-and-team-building" },
  { label: "Team Building", href: "/fitness-and-team-building#team-building" },
  { label: "Camping Gear Hire", href: "/hire#camping" },
  { label: "Tourist Transport", href: "/hire#transport" },
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Adventures", href: "/adventures" },
  { label: "Hire", href: "/hire" },
  { label: "Contact", href: "/contact-us" },
];

const subscribe = () => () => {};

const item = { variants: fadeUp, transition: textTransition };

const LinkColumn = ({
  title,
  links,
}: {
  title: string;
  links: typeof quickLinks;
}) => (
  <motion.nav {...item} aria-label={title}>
    <h3 className="font-montserrat text-sm font-medium uppercase tracking-[0.2em] text-secondary">
      {title}
    </h3>
    <ul className="mt-4 space-y-2.5">
      {links.map(({ label, href }) => (
        <li key={label}>
          <Link
            href={href}
            className="text-sm font-light text-font-primary transition-colors duration-200 hover:text-secondary hover:underline hover:underline-offset-4">
            {label}
          </Link>
        </li>
      ))}
    </ul>
  </motion.nav>
);

const words = ["Adventure?", "Fitness Journey?", "Fun Activity?"];

const RotatingWord = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % words.length),
      2500,
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={words[index]}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="inline-block font-semibold text-secondary">
        {words[index]}
      </motion.span>
    </AnimatePresence>
  );
};

const FooterContainer = () => {
  // Fixed year during prerender, the visitor's current year in the browser
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => 2026,
  );

  return (
    <MotionConfig reducedMotion="user">
      <footer className="w-full bg-primary font-poppins">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger}
          className="mx-auto w-full max-w-7xl px-5 pt-14">
          {/* Call to action */}
          <motion.div
            {...item}
            className="flex flex-col items-start justify-between gap-6 border-b border-secondary/20 pb-10 md:flex-row md:items-center">
            <h2 className="font-montserrat text-3xl font-light tracking-tight text-font-primary md:text-4xl">
              Ready for your next
              {/* Own line, so the changing length doesn't shift the layout */}
              <span className="block min-h-[1.25em]">
                <RotatingWord />
              </span>
            </h2>
            <Link
              href="/#events"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-secondary px-7 py-3 text-sm font-light text-secondary transition-colors duration-300 hover:bg-secondary hover:text-accent">
              Explore Upcoming Events
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </motion.div>

          <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
            {/* Identity and social buttons */}
            <motion.div {...item} className="sm:col-span-2">
              <h3 className="font-montserrat text-xl text-font-primary">
                <span className="font-bold">AFYA</span>{" "}
                <span className="font-light">NJEMA</span>
              </h3>
              <p className="mt-3 max-w-sm text-sm font-light leading-relaxed text-font-primary/80">
                Fun, fitness and adventure for individuals, families and teams
                across East Africa.
              </p>
              <p className="mt-3 flex items-center gap-1.5 text-sm font-light text-font-primary">
                <RiMapPinLine
                  className="size-4 text-secondary"
                  aria-hidden="true"
                />
                Nairobi, Kenya
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {socials.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      aria-label={label}
                      {...(href.startsWith("https")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="flex size-10 items-center justify-center rounded-full border border-secondary text-secondary transition-colors duration-300 hover:bg-secondary hover:text-accent">
                      <Icon className="size-5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            <LinkColumn title="Services" links={services} />
            <LinkColumn title="Quick Links" links={quickLinks} />
          </div>

          <motion.p
            {...item}
            className="border-t border-secondary/20 py-5 text-center text-xs font-light text-font-primary">
            © {year} Afya Njema. All rights reserved.
          </motion.p>
        </motion.div>
      </footer>
    </MotionConfig>
  );
};

export default FooterContainer;
