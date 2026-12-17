"use client";

import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import MarketArt, { type MarketPiece } from "@/components/Shared/MarketArt";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/motion";

const PIECES: MarketPiece[] = [
  {
    name: "books",
    className: "bottom-0 right-[34%] hidden w-[12%] max-w-[110px] lg:block",
  },
  {
    name: "bag",
    className: "bottom-0 right-[22%] hidden w-[8%] max-w-[76px] md:block",
  },
  {
    name: "box",
    className: "-bottom-1 right-[2%] w-[34%] max-w-[190px] md:w-[18%]",
  },
  {
    name: "tag",
    className:
      "right-[6%] top-5 hidden w-[10%] max-w-[90px] rotate-12 opacity-70 md:block",
  },
  {
    name: "heart",
    className:
      "right-[30%] top-7 hidden w-[4%] max-w-[36px] -rotate-12 opacity-60 lg:block",
  },
];

export default function WelcomeBanner({ name }: { name: string }) {
  return (
    <section className="relative isolate overflow-hidden rounded-2xl bg-hero px-6 py-8 sm:px-10 sm:py-10">
      <MarketArt pieces={PIECES} />
      <div
        aria-hidden="true"
        className="hero-scrim absolute inset-0 -z-[1] opacity-70"
      />

      <MotionConfig reducedMotion="user">
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          animate="show"
          className="relative max-w-lg"
        >
          <motion.p
            variants={fadeUp}
            className="text-sm font-semibold text-primary"
          >
            Your dashboard
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="mt-1 text-balance text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Welcome back, {name}!
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-3 text-pretty text-muted-foreground"
          >
            Track your orders, revisit saved items and share what you think
            about the sellers you&apos;ve bought from.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-6 flex flex-wrap gap-3">
            <Button
              asChild
              className="h-11 rounded-xl bg-sun px-6 font-semibold text-sun-foreground transition-transform hover:-translate-y-0.5 hover:bg-sun/90"
            >
              <Link href={ROUTES.browse}>Explore listings</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-xl border-primary bg-transparent px-6 font-semibold text-primary transition-transform hover:-translate-y-0.5 hover:bg-primary/10 hover:text-primary"
            >
              <Link href="/dashboard/user/orders">My orders</Link>
            </Button>
          </motion.div>
        </motion.div>
      </MotionConfig>
    </section>
  );
}
