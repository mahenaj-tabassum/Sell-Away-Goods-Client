"use client";

import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import FurnitureArt, {
  type FurniturePiece,
} from "@/components/Shared/FurnitureArt";
import Logo from "@/components/Shared/Logo";
import { staggerContainer } from "@/lib/motion";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";

const AUTH_PIECES: FurniturePiece[] = [
  { name: "sofa", className: "-bottom-1 -left-6 w-[78%] max-w-[470px]" },
  { name: "lamp", className: "bottom-0 right-[14%] w-[16%] max-w-[90px]" },
  { name: "plant", className: "bottom-0 right-[2%] w-[14%] max-w-[80px]" },
];

type AuthShellProps = {
  mode: "login" | "register";
  redirectTo?: string | null;
};

export default function AuthShell({ mode, redirectTo }: AuthShellProps) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Form side */}
      <div className="flex flex-col">
        <header className="flex items-center justify-between px-5 py-5 sm:px-10">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            Back to home
          </Link>
          {/* The right panel is hidden on small screens, so show the logo here */}
          <div className="lg:hidden">
            <Logo />
          </div>
        </header>

        <main className="flex flex-1 items-center justify-center px-5 pb-12 sm:px-10">
          <MotionConfig reducedMotion="user">
            <motion.div
              key={mode}
              variants={staggerContainer(0.07)}
              initial="hidden"
              animate="show"
              className="w-full max-w-md space-y-6"
            >
              {mode === "login" ? (
                <LoginForm redirectTo={redirectTo} />
              ) : (
                <RegisterForm />
              )}
            </motion.div>
          </MotionConfig>
        </main>
      </div>

      {/* Illustration side */}
      <aside className="relative isolate hidden overflow-hidden bg-hero lg:flex lg:flex-col lg:justify-center lg:px-14">
        <FurnitureArt pieces={AUTH_PIECES} />
        <div aria-hidden="true" className="hero-scrim absolute inset-0" />

        <div className="absolute right-10 top-5 z-10">
          <Logo />
        </div>

        <div className="relative z-10 max-w-md">
          <h2 className="text-balance text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
            Give pre-owned goods a second life
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Verified sellers, moderated listings and secure payments, all in one
            trusted community marketplace.
          </p>
        </div>
      </aside>
    </div>
  );
}
