"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MotionConfig, motion } from "framer-motion";
import { fadeUp, stagger, textTransition } from "@/lib/animations";

type MenuActionProps = {
  setIsMenuOpen: (isOpen: boolean) => void;
};

const links = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about-us" },
  { name: "Adventures", href: "/adventures" },
  { name: "Tours & Travel", href: "/tours-and-travel" },
  { name: "Fitness & Teams", href: "/fitness-and-team-building" },
  { name: "Hire", href: "/hire" },
];

const SmallScreenNav = ({ setIsMenuOpen }: MenuActionProps) => {
  const pathname = usePathname();
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="absolute left-0 top-20 z-50 max-h-[calc(100dvh-5rem)] w-full overflow-y-auto border-t border-secondary/20 bg-primary shadow-lg lg:hidden">
        <motion.nav
          aria-label="Mobile navigation"
          initial="hidden"
          animate="show"
          variants={stagger}
          className="mx-auto flex max-w-md flex-col gap-1 px-5 py-5 font-poppins">
          {links.map(({ name, href }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);

            return (
              <motion.div
                key={href}
                variants={fadeUp}
                transition={textTransition}>
                <Link
                  href={href}
                  onClick={closeMenu}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-full px-5 py-3 text-base transition-colors ${
                    active
                      ? "bg-white font-medium text-secondary"
                      : "font-light text-font-primary active:bg-white/60"
                  }`}>
                  {name}
                </Link>
              </motion.div>
            );
          })}

          <motion.div
            variants={fadeUp}
            transition={textTransition}
            className="mt-4">
            <Link
              href="/contact-us"
              onClick={closeMenu}
              className="group flex items-center justify-center gap-2 rounded-full border border-secondary px-7 py-3 text-base font-light text-secondary transition-colors duration-300 hover:bg-secondary hover:text-accent">
              Contact Us
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </motion.div>
        </motion.nav>
      </div>
    </MotionConfig>
  );
};

export default SmallScreenNav;
