"use client";
import Link from "next/link";
import { motion } from "framer-motion";

type MenuActionProps = {
  setIsMenuOpen: (isOpen: boolean) => void;
};

const links = [
  { name: "HOME", href: "/" },
  { name: "ABOUT", href: "/about" },
  { name: "WHAT WE DO", href: "/#what-we-do" },
  { name: "PROJECTS", href: "/projects" },
  { name: "TEAM", href: "/team" },
  { name: "CONTACT", href: "/contact" },
];

const SmallScreenNav = ({ setIsMenuOpen }: MenuActionProps) => {
  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="absolute top-20 left-0 z-50 max-h-[calc(100vh-5rem)] w-full overflow-y-auto bg-primary/95 shadow-lg backdrop-blur-sm md:hidden">
      <nav
        aria-label="Mobile navigation"
        className="flex flex-col space-y-4 px-10 py-6 font-poppins font-light">
        {links.map((link, index) => (
          <motion.div
            key={link.name}
            initial={{ opacity: 0.5, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              ease: "easeInOut",
              delay: index * 0.1,
            }}>
            <Link
              href={link.href}
              onClick={handleLinkClick}
              className="group relative flex items-center gap-2 pb-1 text-sm uppercase tracking-widest text-gray-200 transition-all duration-300 hover:text-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-3 w-3 -translate-x-2 text-secondary opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>

              {link.name}

              <span className="absolute bottom-0 left-1/2 h-px w-0 -translate-x-1/2 bg-secondary transition-all duration-500 ease-out group-hover:w-full" />
            </Link>
          </motion.div>
        ))}

        {/* Primary call to action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
            delay: links.length * 0.1,
          }}
          className="pt-2">
          <Link
            href="/partner-with-us"
            onClick={handleLinkClick}
            className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-lg border border-accent bg-secondary px-6 py-3 text-sm font-medium uppercase tracking-widest text-primary transition-all duration-300 hover:border-secondary hover:shadow-lg active:scale-95">
            {/* Fill that slides in from the left */}
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-primary transition-transform duration-500 ease-out group-hover:translate-x-0"
            />

            {/* Label */}
            <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
              Partner With Us
            </span>

            {/* Arrow that slides in */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="relative z-10 -ml-4 h-4 w-0 -translate-x-2 text-secondary opacity-0 transition-all duration-500 ease-out group-hover:ml-0 group-hover:w-4 group-hover:translate-x-0 group-hover:opacity-100">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </motion.div>
      </nav>
    </motion.div>
  );
};

export default SmallScreenNav;
