"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import {
  fadeUp,
  imageReveal,
  stagger,
  textTransition,
  viewport,
} from "@/lib/animations";

// TODO: confirm which of these are currently offered
const programmes = [
  {
    title: "Gym Training",
    text: "Qualified instructors and programmes built around your goals.",
    image: "/Fitness/gym.png",
  },
  {
    title: "Bootcamps",
    text: "High-energy outdoor sessions, including HIIT and sprint intervals.",
    image: "/Fitness/bootcamp.png",
  },
  {
    title: "Martial Arts",
    text: "Taekwondo, karate and kickboxing coaching on weekends or on request.",
    image: "/Fitness/martial-arts.png",
  },
  {
    title: "Kids’ Fitness",
    text: "Active play, sports clinics and karate for children.",
    image: "/Fitness/kids.png",
  },
  {
    title: "Group Activities",
    text: "Walking, cycling and dance groups that make fitness social.",
    image: "/Fitness/groups.png",
  },
  {
    title: "Body Composition",
    text: "Testing and posture analysis to guide and track your progress.",
    image: "/Fitness/assessment.png",
  },
];

const teamActivities = [
  "Departmental matches and tournaments",
  "Outdoor bootcamps and hikes",
  "Agility and conditioning coaching",
  "A yearly calendar of excursions",
];

const wellness = [
  { title: "Health Screening", text: "Know where your team stands." },
  { title: "Ergonomics", text: "Better posture and comfort at work." },
  { title: "Massages", text: "Head and shoulder sessions at the office." },
  { title: "Partner Gyms", text: "Discounted access for your employees." },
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

const FitnessPage = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-white font-poppins">
        {/* Banner */}
        <section className="relative flex min-h-[60vh] items-center justify-center px-5 pt-20 text-center">
          <Image
            src="/Fitness/banner.png"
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
              Fitness &amp; Team Building
            </motion.p>
            <motion.h1
              {...item}
              className="mt-4 font-montserrat text-4xl font-light tracking-tight text-accent md:text-6xl">
              Stronger people,{" "}
              <span className="font-semibold text-primary">closer teams.</span>
            </motion.h1>
            <motion.p
              {...item}
              className="mt-5 font-light leading-relaxed text-accent/90">
              Training, bootcamps and team activities that support Afya Njema at
              home and at work.
            </motion.p>
          </motion.div>
        </section>

        {/* Programmes */}
        <section className="mx-auto max-w-7xl px-5 py-16">
          <h2 className="font-montserrat text-3xl font-light tracking-tight text-font-primary md:text-4xl">
            Fitness{" "}
            <span className="font-semibold text-secondary">programmes.</span>
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {programmes.map((programme) => (
              <motion.article
                key={programme.title}
                {...item}
                initial="hidden"
                whileInView="show"
                viewport={viewport}
                className="group">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-primary/40">
                  <Image
                    src={programme.image}
                    alt={programme.title}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <h3 className="mt-4 font-montserrat text-lg font-medium text-font-primary">
                  {programme.title}
                </h3>
                <p className="mt-1 text-sm font-light leading-relaxed text-font-primary/70">
                  {programme.text}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Team building */}
        <section
          id="team-building"
          className="scroll-mt-20 bg-primary/30 py-16">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
            <div className="relative h-80 overflow-hidden rounded-2xl md:h-105">
              <motion.div className="absolute inset-0" {...imageReveal}>
                <Image
                  src="/Fitness/team.png"
                  alt="Colleagues taking part in a team activity"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
            <motion.div {...reveal}>
              <motion.h2
                {...item}
                className="font-montserrat text-3xl font-light text-font-primary md:text-4xl">
                Team{" "}
                <span className="font-semibold text-secondary">building.</span>
              </motion.h2>
              <motion.p
                {...item}
                className="mt-5 font-light leading-relaxed text-font-primary/80">
                Get colleagues out of their routine and working together through
                activity and friendly competition.
              </motion.p>
              <ul className="mt-6 space-y-3">
                {teamActivities.map((activity) => (
                  <motion.li
                    key={activity}
                    {...item}
                    className="border-l border-secondary pl-4 text-sm font-light text-font-primary">
                    {activity}
                  </motion.li>
                ))}
              </ul>
              <motion.div {...item}>
                <Link
                  href="/contact-us"
                  className={`${button} mt-8 bg-secondary text-accent`}>
                  Plan a Team Event
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Corporate wellness */}
        <section
          id="corporate-wellness"
          className="scroll-mt-20 bg-secondary px-5 py-16 text-center">
          <motion.div {...reveal} className="mx-auto max-w-7xl">
            <motion.h2
              {...item}
              className="font-montserrat text-3xl font-light text-accent md:text-4xl">
              Corporate{" "}
              <span className="font-semibold text-primary">wellness.</span>
            </motion.h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {wellness.map(({ title, text }) => (
                <motion.div
                  key={title}
                  {...item}
                  className="border-t border-primary/30 pt-6">
                  <h3 className="font-montserrat text-lg font-medium text-accent">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm font-light text-primary">{text}</p>
                </motion.div>
              ))}
            </div>
            <motion.div {...item}>
              <Link
                href="/contact-us"
                className={`${button} mt-10 bg-primary text-font-primary`}>
                Request a Proposal
              </Link>
            </motion.div>
          </motion.div>
        </section>
      </div>
    </MotionConfig>
  );
};

export default FitnessPage;
