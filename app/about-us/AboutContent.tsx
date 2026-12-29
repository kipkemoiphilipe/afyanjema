"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import {
  RiBriefcaseLine,
  RiBodyScanLine,
  RiComputerLine,
  RiHeartPulseLine,
  RiRunLine,
  RiTeamLine,
} from "react-icons/ri";
import {
  fadeUp,
  imageReveal,
  stagger,
  textTransition,
  viewport,
} from "@/lib/animations";

const heroWords = ["adventure", "community", "escape"];

const services = [
  {
    title: "Corporate Wellness",
    text: "Workplace programmes for healthier, more engaged teams.",
    icon: RiBriefcaseLine,
  },
  {
    title: "Health Testing",
    text: "Body composition tests and postural assessment.",
    icon: RiBodyScanLine,
  },
  {
    title: "Workplace Ergonomics",
    text: "Practical interventions for better posture at work.",
    icon: RiComputerLine,
  },
  {
    title: "Gym Management",
    text: "Qualified instructors and tailored fitness programmes.",
    icon: RiHeartPulseLine,
  },
  {
    title: "Sports & Activities",
    text: "Coaches, departmental matches and tournaments.",
    icon: RiTeamLine,
  },
  {
    title: "Bootcamps & Hikes",
    text: "Outdoor fitness, hikes and excursions through the year.",
    icon: RiRunLine,
  },
];

const steps = [
  { title: "Test", text: "We assess where you are." },
  { title: "Recommend", text: "We match actions to your results." },
  { title: "Implement", text: "We put the programme to work." },
  { title: "Monitor", text: "We track progress and adjust." },
];

const Reveal = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <motion.div
    initial="hidden"
    whileInView="show"
    viewport={viewport}
    variants={stagger}
    className={className}>
    {children}
  </motion.div>
);

const Item = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <motion.div
    variants={fadeUp}
    transition={textTransition}
    className={className}>
    {children}
  </motion.div>
);

const RotatingWord = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(
      () => setIndex((i) => (i + 1) % heroWords.length),
      2500,
    );
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <span className="sr-only">adventure, community and escape.</span>
      {/* Words share one grid cell, so the layout doesn't jump */}
      <span aria-hidden="true" className="grid font-semibold text-primary">
        {heroWords.map((word, i) => (
          <span
            key={word}
            className={`col-start-1 row-start-1 transition-all duration-500 ${
              i === index
                ? "translate-y-0 opacity-100"
                : "translate-y-3 opacity-0"
            }`}>
            {word}
          </span>
        ))}
      </span>
    </>
  );
};

const Heading = ({
  eyebrow,
  title,
  accent,
}: {
  eyebrow: string;
  title: string;
  accent: string;
}) => (
  <Item>
    <p className="text-xs font-medium uppercase tracking-[0.3em] text-secondary">
      {eyebrow}
    </p>
    <h2 className="mt-3 font-montserrat text-3xl font-light tracking-tight text-font-primary md:text-4xl">
      {title} <span className="font-semibold text-secondary">{accent}</span>
    </h2>
  </Item>
);

const Photo = ({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className: string;
}) => (
  <div className={`relative overflow-hidden ${className}`}>
    <motion.div className="absolute inset-0" {...imageReveal}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover"
      />
    </motion.div>
  </div>
);

const body = "mt-5 text-base font-light leading-relaxed text-font-primary/80";

const AboutPage = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-white font-poppins">
        {/* 1. Full-width hero */}
        <section className="relative flex min-h-[80vh] items-center justify-center px-5 pt-20 text-center">
          <Image
            src="/About/abouth.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-font-primary/70" />
          <Reveal className="relative max-w-3xl">
            <Item className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
              About Afya Njema
            </Item>
            <Item>
              <h1 className="mt-4 font-montserrat text-4xl font-light leading-tight tracking-tight text-accent md:text-6xl">
                Where wellness meets <RotatingWord />
              </h1>
            </Item>
            <Item className="mt-6 text-base font-light leading-relaxed text-accent/90 md:text-lg">
              Practical solutions that help our clients stay healthy, active and
              connected.
            </Item>
          </Reveal>
        </section>

        {/* 2. Image left, story right */}
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
          <Photo
            src="/About/story.png"
            alt="Afya Njema members exercising together"
            className="h-80 rounded-2xl md:h-105"
          />
          <Reveal>
            <Heading
              eyebrow="Who We Are"
              title="Wellness in its"
              accent="entirety."
            />
            <Item className={body}>
              Afya Njema Fitness and Consultant Limited believes wellness is
              about lifestyle and taking charge of the choices that keep us
              healthy: physically, emotionally and psychologically.
            </Item>
            <Item className={body}>
              Our mission is to provide a range of practical solutions for all
              populations, geared to achieving wellness in its entirety, in the
              gym, at the workplace and outdoors.
            </Item>
          </Reveal>
        </section>

        {/* 3. Six-card grid */}
        <section className=" mx-auto w-full max-w-7xl scroll-mt-24 bg-primary/30 px-5 py-16">
          <Reveal className="mx-auto max-w-7xl px-5">
            <div className="text-center">
              <Heading
                eyebrow="What We Offer"
                title="Built around your"
                accent="wellbeing."
              />
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {services.map(({ title, text, icon: Icon }) => (
                <Item key={title} className="rounded-2xl bg-white p-7">
                  <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-montserrat text-lg font-medium text-font-primary">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-font-primary/70">
                    {text}
                  </p>
                </Item>
              ))}
            </div>
          </Reveal>
        </section>

        {/* 4. Dark band */}
        <section className="mx-auto  max-w-7xl bg-secondary py-16 rounded-2xl my-5">
          <Reveal className="grid gap-8 px-5 text-center sm:grid-cols-2 md:grid-cols-4">
            {steps.map(({ title, text }, i) => (
              <Item key={title}>
                <p className="font-montserrat text-4xl font-light text-primary">
                  0{i + 1}
                </p>
                <h3 className="mt-3 font-montserrat text-lg font-medium text-accent">
                  {title}
                </h3>
                <p className="mt-1 text-sm font-light text-primary">{text}</p>
              </Item>
            ))}
          </Reveal>
        </section>

        {/* 5. Text left, image right */}
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
          <Reveal>
            <Heading
              eyebrow="For Staff Members in Various Workplaces"
              title="Healthier teams,"
              accent="better days."
            />
            <Item className={body}>
              We run wellness programmes at your gym or office, with health
              testing, matching interventions and follow-up that support
              employee wellbeing and engagement.
            </Item>
            <Item>
              <Link
                href="/fitness-and-team-building#corporate-wellness"
                className="mt-8 inline-block rounded-full bg-secondary px-7 py-3 text-sm font-light text-accent transition-opacity hover:opacity-85">
                Explore Corporate Wellness
              </Link>
            </Item>
          </Reveal>
          <Photo
            src="/About/workplace.png"
            alt="A workplace wellness session"
            className="h-80 rounded-2xl md:h-105"
          />
        </section>

        {/* 6. Closing card */}
        <section className="px-5 pb-20">
          <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-secondary lg:grid-cols-2">
            <Photo
              src="/About/cta.png"
              alt="Hikers on a trail"
              className="min-h-72"
            />
            <Reveal className="p-8 md:p-12">
              <Item>
                <h2 className="font-montserrat text-3xl font-light text-accent">
                  Your wellness journey{" "}
                  <span className="font-semibold text-primary">
                    starts here.
                  </span>
                </h2>
              </Item>
              <Item className="mt-5 text-base font-light leading-relaxed text-primary">
                Tell us your goals, whether for yourself, your family or your
                team.
              </Item>
              <Item>
                <Link
                  href="/contact-us"
                  className="mt-8 inline-block rounded-full bg-primary px-7 py-3 text-sm font-medium text-font-primary transition-opacity hover:opacity-85">
                  Talk to Us
                </Link>
              </Item>
            </Reveal>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
};

export default AboutPage;
