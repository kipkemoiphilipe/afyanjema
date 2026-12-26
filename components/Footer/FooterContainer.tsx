"use client";

import Link from "next/link";

import { motion } from "framer-motion";
import {
  RiTeamLine,
  RiMailLine,
  RiPhoneLine,
  RiWhatsappLine,
  RiFacebookCircleLine,
  RiMapPinLine,
} from "react-icons/ri";
import {
  FaHiking,
  FaCampground,
  FaRoute,
  FaDumbbell,
  FaShuttleVan,
} from "react-icons/fa";

// Shared variants
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const slideLeft = {
  hidden: { opacity: 0, x: -32 },
  show: { opacity: 1, x: 0 },
};

const slideRight = {
  hidden: { opacity: 0, x: 32 },
  show: { opacity: 1, x: 0 },
};

const iconPop = {
  hidden: { opacity: 0, scale: 0.6 },
  show: { opacity: 1, scale: 1 },
};

// TODO: confirm these with the client (taken from the company profile)
const contact = {
  email: "mailto:abdiindire@gmail.com",
  phone: "tel:+254725686129",
  whatsapp: "https://wa.me/254725686129",
  facebook: "https://facebook.com/your-page", // placeholder
};

const connectLinks = [
  { label: "Email", href: contact.email, icon: RiMailLine, external: false },
  { label: "Phone", href: contact.phone, icon: RiPhoneLine, external: false },
  {
    label: "WhatsApp",
    href: contact.whatsapp,
    icon: RiWhatsappLine,
    external: true,
  },
  {
    label: "Facebook",
    href: contact.facebook,
    icon: RiFacebookCircleLine,
    external: true,
  },
];

const services = [
  { label: "Hiking & Camping", href: "/adventures", icon: FaHiking },
  { label: "Tours & Local Guides", href: "/tours-and-travel", icon: FaRoute },
  {
    label: "Gym Training & Bootcamps",
    href: "/fitness-and-team-building",
    icon: FaDumbbell,
  },
  {
    label: "Team Building",
    href: "/fitness-and-team-building#team-building",
    icon: RiTeamLine,
  },
  { label: "Camping Gear Hire", href: "/hire#camping", icon: FaCampground },
  { label: "Tourist Transport", href: "/hire#transport", icon: FaShuttleVan },
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Adventures", href: "/adventures" },
  { label: "Hire", href: "/hire" },
  { label: "Contact", href: "/contact-us" },
];

const FooterContainer = () => {
  return (
    <footer className="footercontainer flex w-full items-center justify-center   bg-primary">
      <section className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-4">
        {/* CTA banner */}
        <motion.div
          className="my-5 w-full overflow-hidden rounded-2xl border border-secondary/20 bg-white shadow-lg md:h-50"
          initial={{ opacity: 0, y: 32, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}>
          <div className="flex h-full flex-col items-center justify-center px-5 py-5 font-poppins md:flex-row md:justify-between md:px-10">
            <motion.h3
              className="mb-5 mt-3 w-full self-center text-3xl font-bold tracking-tight text-font-primary md:my-0 md:w-1/2 md:text-5xl"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}>
              Ready for Your Next <br />
              <span className="font-semibold text-secondary/90 md:text-4xl">
                Adventure?
              </span>
              <span className="mt-3 block h-1 w-16 rounded-full bg-secondary" />
            </motion.h3>

            <div className="flex w-full items-center justify-center md:w-1/3 md:justify-end">
              <motion.div
                className="w-[80%] md:w-auto"
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}>
                <Link
                  href="/contact-us"
                  className="group relative my-3 flex w-full items-center justify-center gap-2 overflow-hidden rounded-lg border border-secondary bg-secondary px-4 py-2 text-sm font-medium uppercase tracking-widest text-accent transition-all duration-300 hover:shadow-lg active:scale-95 md:min-w-[200px] md:px-8 md:py-3 md:text-base">
                  {/* Fill that slides in from the left */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-full bg-accent transition-transform duration-500 ease-out group-hover:translate-x-0"
                  />
                  <span className="relative z-10 transition-colors duration-300 group-hover:text-secondary">
                    Book Now
                  </span>
                  {/* Arrow that slides in */}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="relative z-10 -ml-2 h-4 w-0 -translate-x-2 text-secondary opacity-0 transition-all duration-500 ease-out group-hover:ml-0 group-hover:w-4 group-hover:translate-x-0 group-hover:opacity-100">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Main footer columns */}
        <div className="mt-5 flex w-full flex-col-reverse md:min-h-50 md:flex-row">
          {/* Left: identity + connect */}
          <motion.div
            className="my-3 flex w-full flex-col space-y-5 px-2 md:w-1/2 md:px-3"
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.3 }}
            variants={{ show: { transition: { staggerChildren: 0.12 } } }}>
            <motion.div
              className="flex flex-col space-y-1"
              variants={slideLeft}
              transition={{ duration: 0.6, ease: "easeOut" }}>
              <h3 className="text-xl font-bold text-secondary">
                AFYA NJEMA{" "}
                <span className="font-light text-font-primary">
                  Fitness & Adventure
                </span>
              </h3>
              <span className="max-w-sm font-light text-font-primary">
                Hiking, camping, tours, fitness and hire services for
                individuals, families and teams.
              </span>
              <span className="flex items-center gap-1.5 pt-1 text-sm uppercase text-font-primary">
                <RiMapPinLine
                  className="size-4 text-secondary"
                  aria-hidden="true"
                />
                Nairobi, Kenya
              </span>
            </motion.div>

            <motion.div
              className="flex flex-col space-y-3"
              variants={slideLeft}
              transition={{ duration: 0.6, ease: "easeOut" }}>
              <h3 className="text-xl font-bold text-font-primary">
                Get In Touch
              </h3>
              <ul className="flex flex-row space-x-1.5">
                {connectLinks.map(({ label, href, icon: Icon, external }) => (
                  <motion.li
                    key={label}
                    className="group relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-secondary transition-colors duration-300 hover:bg-secondary"
                    variants={iconPop}
                    transition={{ duration: 0.4, ease: "easeOut" }}>
                    <a
                      href={href}
                      aria-label={label}
                      className="flex h-full w-full items-center justify-center"
                      {...(external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}>
                      <Icon className="size-5 text-secondary transition-transform duration-500 group-hover:scale-110 group-hover:text-secondary" />
                    </a>

                    {/* Animated circular border */}
                    <svg
                      viewBox="0 0 100 100"
                      className="pointer-events-none absolute -inset-0.5 h-[calc(100%+4px)] w-[calc(100%+4px)] -rotate-90"
                      fill="none"
                      aria-hidden="true">
                      <circle
                        cx="50"
                        cy="50"
                        r="47"
                        pathLength="100"
                        strokeWidth="5"
                        strokeLinecap="round"
                        className="stroke-secondary [stroke-dasharray:100] [stroke-dashoffset:100] transition-[stroke-dashoffset] duration-700 ease-in-out group-hover:[stroke-dashoffset:0]"
                      />
                    </svg>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          {/* Right: services + quick links */}
          <motion.div
            className="flex w-full flex-row justify-between space-x-5 px-2 font-poppins md:w-1/2 md:justify-end md:px-5"
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.3 }}
            variants={{ show: { transition: { staggerChildren: 0.15 } } }}>
            <motion.div
              className="my-3"
              variants={slideRight}
              transition={{ duration: 0.6, ease: "easeOut" }}>
              <h3 className="mb-4 text-lg font-medium text-secondary">
                Services
              </h3>
              <ul className="space-y-1.5 text-sm font-light text-font-primary">
                {services.map(({ label, href, icon: Icon }) => (
                  <motion.li
                    key={label}
                    variants={fadeUp}
                    transition={{ duration: 0.4, ease: "easeOut" }}>
                    <Link
                      href={href}
                      className="group flex items-center space-x-2 transition-colors duration-200 hover:text-secondary">
                      <Icon
                        className="shrink-0 text-secondary transition-transform duration-300 group-hover:scale-125"
                        aria-hidden="true"
                      />
                      <span>{label}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              className="my-3 min-w-24"
              variants={slideRight}
              transition={{ duration: 0.6, ease: "easeOut" }}>
              <h3 className="mb-4 text-base font-medium text-secondary md:text-lg">
                Quick Links
              </h3>
              <ul className="space-y-2 pl-2 text-sm font-light text-font-primary">
                {quickLinks.map((link) => (
                  <motion.li
                    key={link.label}
                    variants={fadeUp}
                    transition={{ duration: 0.4, ease: "easeOut" }}>
                    <Link
                      href={link.href}
                      className="group relative inline-block pb-0.5 text-font-primary transition-colors duration-200 hover:text-secondary/70">
                      {link.label}
                      <span className="absolute bottom-0 left-0 h-px w-0 bg-secondary transition-all duration-300 group-hover:w-full group-hover:bg-secondary" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div
          className="mt-4 flex h-10 w-full flex-row items-center justify-center space-x-1 border-t border-secondary/20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}>
          <span className="text-xs text-font-primary">
            &copy; 2026 AFYA NJEMA
          </span>
          <span className="text-xs text-secondary">All Rights Reserved</span>
        </motion.div>
      </section>
    </footer>
  );
};

export default FooterContainer;
