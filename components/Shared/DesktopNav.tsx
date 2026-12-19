"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import SearchBar from "./SearchBar";
import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/lib/constants";
import { isActivePath } from "@/lib/navigation";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Centre of the desktop navbar.
 * Search icon -> links fade out, search field expands in the same spot.
 * X or Esc    -> links come back.
 */
export default function DesktopNav() {
  const [searching, setSearching] = useState(false);
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="relative hidden h-11 flex-1 items-center justify-center lg:flex"
    >
      <AnimatePresence mode="wait" initial={false}>
        {searching ? (
          <motion.div
            key="search"
            initial={{ opacity: 0, scaleX: 0.5 }}
            animate={{ opacity: 1, scaleX: 1 }}
            exit={{ opacity: 0, scaleX: 0.5 }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            className="w-full max-w-140 origin-center"
          >
            <SearchBar autoFocus onClose={() => setSearching(false)} />
          </motion.div>
        ) : (
          <motion.div
            key="links"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            <ul className="flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const active = isActivePath(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "rounded-lg px-3 py-2 text-[15px] font-medium transition-colors hover:bg-accent",
                        active ? "text-primary" : "text-foreground",
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open search"
                  onClick={() => setSearching(true)}
                  className="rounded-full cursor-pointer"
                >
                  <Search className="size-5" />
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
