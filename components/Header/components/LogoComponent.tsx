"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";

export default function LogoComponent() {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}>
        <Link
          href="/"
          aria-label="Afya Njema - Home"
          className="group inline-flex items-center gap-2">
          <Image
            src="/Logo/logo.png"
            alt="Afya Njema logo"
            width={48}
            height={48}
            priority
            className="h-11 w-11 shrink-0 rounded-full object-contain p-1 transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none sm:h-13 sm:w-13"
          />
          <span className="whitespace-nowrap text-base tracking-tight text-font-primary transition-colors duration-200 group-hover:text-secondary">
            <span className="font-bold">AFYA</span>{" "}
            <span className="font-light">NJEMA</span>
          </span>
        </Link>
      </motion.div>
    </MotionConfig>
  );
}
