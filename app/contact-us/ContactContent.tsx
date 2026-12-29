"use client";

import { MotionConfig, motion } from "framer-motion";
import {
  RiMailLine,
  RiMapPinLine,
  RiPhoneLine,
  RiWhatsappLine,
} from "react-icons/ri";
import { fadeUp, stagger, textTransition, viewport } from "@/lib/animations";

// TODO: confirm these with the client
const WHATSAPP = "254725686129";

const details = [
  {
    label: "Phone",
    value: "0725 686 129",
    href: "tel:+254725686129",
    icon: RiPhoneLine,
  },
  {
    label: "Phone",
    value: "0780 716 940",
    href: "tel:+254780716940",
    icon: RiPhoneLine,
  },
  {
    label: "Email",
    value: "info@afyanjemaadventures.com",
    href: "mailto:info@afyanjemaadventures.com",
    icon: RiMailLine,
  },
  {
    label: "Location",
    value: "Nairobi City Centre, Kenya",
    icon: RiMapPinLine,
  },
];

const interests = [
  "Hiking & Camping",
  "Tours & Travel",
  "Gym Training & Bootcamps",
  "Team Building",
  "Corporate Wellness",
  "Gear & Transport Hire",
];

const item = { variants: fadeUp, transition: textTransition };

const field =
  "mt-1 w-full rounded-lg border border-primary bg-white px-4 py-3 text-sm font-light text-font-primary outline-none focus:border-secondary focus:ring-1 focus:ring-secondary";

const ContactPage = () => {
  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = `Hello Afya Njema, my name is ${data.get("name")}. I am interested in ${data.get("interest")}.\n\n${data.get("message")}`;
    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <section className="mx-auto w-full max-w-7xl px-5 pb-20 pt-28 font-poppins">
        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger}
          className="text-center">
          <motion.p
            {...item}
            className="text-xs font-medium uppercase tracking-[0.3em] text-secondary">
            Contact Us
          </motion.p>
          <motion.h1
            {...item}
            className="mt-3 font-montserrat text-3xl font-light tracking-tight text-font-primary md:text-5xl">
            Let’s get you{" "}
            <span className="font-semibold text-secondary">moving.</span>
          </motion.h1>
          <motion.p
            {...item}
            className="mx-auto mt-5 max-w-xl font-light text-font-primary/80">
            Ask about an adventure, a tour, a fitness programme or hiring
            equipment.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          variants={stagger}
          className="mt-14 grid gap-8 lg:grid-cols-5">
          {/* Details */}
          <motion.div
            {...item}
            className="rounded-3xl bg-secondary p-8 lg:col-span-2">
            <h2 className="font-montserrat text-2xl font-light text-accent">
              Get in touch
            </h2>
            <ul className="mt-8 space-y-6">
              {details.map(({ label, value, href, icon: Icon }) => (
                <li key={value} className="flex items-center gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-secondary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 font-light">
                    <p className="text-xs text-primary">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        className="break-all text-sm text-accent hover:underline">
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm text-accent">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Enquiry form */}
          <motion.div
            {...item}
            className="rounded-3xl bg-primary/30 p-8 lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-5">
              <label className="block text-sm font-light text-font-primary">
                Your name
                <input
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className={field}
                />
              </label>
              <label className="block text-sm font-light text-font-primary">
                I’m interested in
                <select name="interest" className={field}>
                  {interests.map((interest) => (
                    <option key={interest}>{interest}</option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-light text-font-primary">
                Message
                <textarea name="message" rows={5} required className={field} />
              </label>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-3 text-sm font-light text-accent transition-opacity hover:cursor-pointer hover:opacity-85">
                <RiWhatsappLine className="size-4" aria-hidden="true" />
                Send on WhatsApp
              </button>
            </form>
          </motion.div>
        </motion.div>
      </section>
    </MotionConfig>
  );
};

export default ContactPage;
