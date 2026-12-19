"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import FurnitureArt, {
  type FurniturePiece,
} from "@/components/Shared/FurnitureArt";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { HERO_AVATARS, HERO_CONTENT as c } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/motion";

/** Where each furniture piece sits. */
const PIECES: FurniturePiece[] = [
  {
    name: "shelf",
    className:
      "right-[3%] top-28 hidden w-[11vw] max-w-[140px] opacity-60 lg:block",
  },
  {
    name: "sofa",
    className: "-bottom-1 -left-[3%] w-[58vw] max-w-[520px] md:w-[42vw]",
  },
  {
    name: "lamp",
    className: "bottom-0 left-[37%] hidden w-[9vw] max-w-[110px] lg:block",
  },
  {
    name: "plant",
    className: "bottom-0 right-[27%] hidden w-[7vw] max-w-[90px] lg:block",
  },
  {
    name: "chair",
    className: "-bottom-1 -right-[2%] w-[40vw] max-w-[330px] md:w-[26vw]",
  },
];

export default function HeroSection() {
  return (
    <section className="relative isolate -mt-18 flex min-h-160 items-center justify-center overflow-hidden bg-hero px-4 pb-40 pt-36 text-center md:min-h-[min(100svh,780px)] md:pb-0 md:pt-20">
      {/* ---------- Background: optional photo -> furniture art -> scrim ---------- */}
      {c.backgroundImage && (
        <Image
          src={c.backgroundImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] overflow-hidden"
      >
        <FurnitureArt pieces={PIECES} />
      </div>

      <div aria-hidden="true" className="hero-scrim absolute inset-0 z-[2]" />

      {/* ---------- Content ---------- */}
      <MotionConfig reducedMotion="user">
        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          animate="show"
          className="relative z-10 mx-auto max-w-3xl"
        >
          {/* Heading */}
          <motion.h1
            variants={fadeUp}
            className="text-balance text-4xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {c.titleStart} <span className="text-primary">{c.titleAccent}</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {c.description}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Button
              asChild
              size="lg"
              className="h-12 rounded-xl bg-sun px-7 text-base font-semibold text-sun-foreground transition-transform hover:-translate-y-0.5 hover:bg-sun/90"
            >
              <Link href={c.primaryCTA.href}>{c.primaryCTA.label}</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-xl border-primary bg-transparent px-7 text-base font-semibold text-primary transition-transform hover:-translate-y-0.5 hover:bg-primary/10 hover:text-primary"
            >
              <Link href={c.secondaryCTA.href}>{c.secondaryCTA.label}</Link>
            </Button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-muted-foreground"
          >
            <div className="flex" aria-hidden="true">
              {HERO_AVATARS.map((p) => (
                <Avatar
                  key={p.initials}
                  className="-ml-2.5 size-[38px] border-2 border-hero first:ml-0"
                >
                  <AvatarFallback
                    style={{ backgroundColor: p.color }}
                    className="text-[13px] font-semibold text-[#12261E]"
                  >
                    {p.initials}
                  </AvatarFallback>
                </Avatar>
              ))}
            </div>
            <span>{c.socialProof}</span>
          </motion.div>
        </motion.div>
      </MotionConfig>
    </section>
  );
}
