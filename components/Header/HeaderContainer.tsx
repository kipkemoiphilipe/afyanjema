"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import SmallScreenNav from "./components/SmallScreenNav";
import BigScreenNav from "./components/BigScreenNav";
import LogoComponent from "./components/LogoComponent";

const HeaderContainer = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      // hide on scroll down, show on scroll up
      setHidden(currentScrollY > lastScrollY && currentScrollY > 80);
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={false}
      animate={{ y: hidden && !isMenuOpen ? -100 : 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="headercontainer fixed left-0 top-0 z-50 flex h-20 w-full items-center justify-center bg-primary/80 backdrop-blur-md">
      <div className="flex h-full w-full max-w-7xl items-center justify-between px-4 ">
        <LogoComponent />

        <BigScreenNav />

        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          className="ml-auto block rounded-full bg-secondary p-2 text-primary hover:cursor-pointer lg:hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={
                isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"
              }
            />
          </svg>
        </button>

        {isMenuOpen && (
          <div className="lg:hidden">
            <SmallScreenNav setIsMenuOpen={setIsMenuOpen} />
          </div>
        )}
      </div>
    </motion.header>
  );
};

export default HeaderContainer;
