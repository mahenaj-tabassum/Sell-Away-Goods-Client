"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { useAssistantChat } from "@/hooks/useAssistantChat";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { SITE } from "@/lib/constants";
import AssistantChat from "./AssistantChat";

export default function AssistantButton() {
  const [open, setOpen] = useState(false);
  const chat = useAssistantChat(); // lives here, so closing the panel keeps the chat

  useEscapeKey(open ? () => setOpen(false) : undefined);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {open && <AssistantChat chat={chat} onClose={() => setOpen(false)} />}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close assistant" : `Open ${SITE.assistantName}`}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="group fixed bottom-5 right-4 z-40 flex h-14 cursor-pointer items-center gap-2 rounded-full bg-primary px-4 text-primary-foreground shadow-lg shadow-primary/30 outline-none transition-shadow hover:shadow-xl focus-visible:ring-4 focus-visible:ring-primary/30"
      >
        {open ? (
          <X className="size-6" />
        ) : (
          <>
            <Sparkles className="size-6" strokeWidth={2.2} />
            <span className="hidden text-sm font-semibold md:inline">
              Ask {SITE.assistantName.replace(" Assistant", "")}
            </span>
            <span
              aria-hidden="true"
              className="absolute -right-0.5 -top-0.5 size-3.5 rounded-full bg-sun ring-2 ring-background"
            />
          </>
        )}
      </motion.button>
    </MotionConfig>
  );
}
