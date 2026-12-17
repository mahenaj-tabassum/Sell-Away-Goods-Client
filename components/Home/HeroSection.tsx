"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { HERO_AVATARS, HERO_CONTENT as c } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Where each furniture piece sits. Colour comes from the --fur token, so it follows the theme. */
const PIECES = [
  {
    id: "fa-shelf",
    viewBox: "0 0 160 260",
    className:
      "right-[3%] top-28 hidden w-[11vw] max-w-[140px] opacity-60 lg:block",
  },
  {
    id: "fa-sofa",
    viewBox: "0 0 360 150",
    className: "-bottom-1 -left-[3%] w-[58vw] max-w-[520px] md:w-[42vw]",
  },
  {
    id: "fa-lamp",
    viewBox: "0 0 100 290",
    className: "bottom-0 left-[37%] hidden w-[9vw] max-w-[110px] lg:block",
  },
  {
    id: "fa-plant",
    viewBox: "0 0 120 240",
    className: "bottom-0 right-[27%] hidden w-[7vw] max-w-[90px] lg:block",
  },
  {
    id: "fa-chair",
    viewBox: "0 0 200 190",
    className: "-bottom-1 -right-[2%] w-[40vw] max-w-[330px] md:w-[26vw]",
  },
];

export default function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[640px] items-center justify-center overflow-hidden bg-hero px-4 pb-40 pt-36 text-center md:min-h-[min(100svh,780px)]">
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
        {/* Shapes referenced below with <use href="#fa-..." /> */}
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <defs>
            <g id="fa-sofa">
              <rect x="40" y="20" width="280" height="70" rx="20" />
              <rect x="0" y="55" width="56" height="75" rx="18" />
              <rect x="304" y="55" width="56" height="75" rx="18" />
              <rect x="30" y="80" width="300" height="50" rx="14" />
              <rect x="40" y="130" width="14" height="20" rx="4" />
              <rect x="306" y="130" width="14" height="20" rx="4" />
            </g>
            <g id="fa-lamp">
              <path d="M30 20h40l18 70H12z" />
              <rect x="47" y="90" width="6" height="170" />
              <ellipse cx="50" cy="270" rx="32" ry="10" />
            </g>
            <g id="fa-chair">
              <rect x="30" y="10" width="140" height="100" rx="30" />
              <rect x="0" y="70" width="50" height="80" rx="20" />
              <rect x="150" y="70" width="50" height="80" rx="20" />
              <rect x="20" y="105" width="160" height="45" rx="14" />
              <rect x="30" y="150" width="10" height="36" rx="3" />
              <rect x="160" y="150" width="10" height="36" rx="3" />
            </g>
            <g id="fa-plant">
              <ellipse cx="60" cy="40" rx="18" ry="34" />
              <ellipse
                cx="34"
                cy="62"
                rx="14"
                ry="28"
                transform="rotate(-30 34 62)"
              />
              <ellipse
                cx="86"
                cy="62"
                rx="14"
                ry="28"
                transform="rotate(30 86 62)"
              />
              <path d="M38 100h44l-6 40H44z" />
              <rect x="16" y="140" width="88" height="10" rx="5" />
              <rect x="26" y="150" width="8" height="86" />
              <rect x="86" y="150" width="8" height="86" />
            </g>
            <g id="fa-shelf">
              <path
                fillRule="evenodd"
                d="M0 0h160v260H0zM10 10v70h140V10zM10 90v70h140V90zM10 170v80h140v-80z"
              />
              <rect x="22" y="30" width="14" height="50" />
              <rect x="40" y="40" width="12" height="40" />
              <rect x="100" y="110" width="40" height="50" />
              <rect x="30" y="200" width="50" height="50" />
            </g>
          </defs>
        </svg>

        {PIECES.map((p) => (
          <svg
            key={p.id}
            viewBox={p.viewBox}
            className={cn(
              "pointer-events-none absolute fill-current text-fur",
              p.className,
            )}
          >
            <use href={`#${p.id}`} />
          </svg>
        ))}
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
