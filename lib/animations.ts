export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export const stagger = { show: { transition: { staggerChildren: 0.12 } } };

export const viewport = { once: false, amount: 0.2 };

export const textTransition = { duration: 0.6, ease: "easeOut" } as const;

export const imageReveal = {
  initial: { opacity: 0, filter: "blur(8px)", scale: 1.05 },
  whileInView: { opacity: 1, filter: "blur(0px)", scale: 1 },
  viewport,
  transition: { duration: 1, ease: "easeOut", delay: 0.3 },
} as const;
