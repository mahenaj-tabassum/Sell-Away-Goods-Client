import type { Variants } from "framer-motion";

export const EASE_OUT: [number, number, number, number] = [0.2, 0.8, 0.2, 1];

/** Parent: staggers its motion children */
export const staggerContainer = (stagger = 0.1, delay = 0.05): Variants => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: stagger,
      delayChildren: delay,
    },
  },
});

/** Child: fade in while sliding up. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};
