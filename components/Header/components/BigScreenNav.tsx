"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MotionConfig, motion } from "framer-motion";

const links = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about-us" },
  { name: "Adventures", href: "/adventures" },
  { name: "Tours & Travel", href: "/tours-and-travel" },
  { name: "Fitness & Teams", href: "/fitness-and-team-building" },
  { name: "Hire", href: "/hire" },
];

const BigScreenNav = () => {
  const pathname = usePathname();

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
        className="hidden flex-1 items-center pl-4 font-jakarta lg:flex">
        {/* Centred pill */}
        <nav className="mx-auto flex items-center gap-1 rounded-full bg-white p-1">
          {links.map(({ name, href }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);

            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`relative whitespace-nowrap rounded-full px-3 py-2 text-sm text-font-primary transition-colors duration-200 xl:px-4 ${
                  active ? "" : "hover:bg-primary/40"
                }`}>
                {/* Highlight glides to the current page */}
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-primary"
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  />
                )}
                <span className="relative">{name}</span>
              </Link>
            );
          })}
        </nav>

        <Link
          href="/contact-us"
          className="ml-4 whitespace-nowrap rounded-full bg-secondary px-2 py-2 text-sm text-primary transition-opacity duration-200 hover:opacity-85 xl:px-6">
          Contact Us
        </Link>
      </motion.div>
    </MotionConfig>
  );
};

export default BigScreenNav;
