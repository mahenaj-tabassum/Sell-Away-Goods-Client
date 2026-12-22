"use client";

import { MotionConfig, motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/motion";

const viewport = { once: true, margin: "0px 0px -80px 0px" } as const;

type Props = { children: React.ReactNode; className?: string };

/** One block fades up when it scrolls into view */
export function Reveal({ children, className }: Props) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

/** Children (RevealItem) appear one after another */
export function RevealGroup({
  children,
  className,
  stagger = 0.08,
}: Props & { stagger?: number }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        variants={staggerContainer(stagger, 0)}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

export function RevealItem({ children, className }: Props) {
  return (
    <motion.div className={className} variants={fadeUp}>
      {children}
    </motion.div>
  );
}
