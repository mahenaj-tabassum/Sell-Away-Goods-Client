"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CircleAlert, Info, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { ChatMessageData } from "@/types/assistant";
import AssistantAvatar from "./AssistantAvatar";
import ListingMiniCard from "./ListingMiniCard";

/** Minimal **bold** support. Everything else stays plain text (no HTML injection). */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/(\*\*[^*]+\*\*)/g)
        .map((p, i) =>
          p.length > 4 && p.startsWith("**") && p.endsWith("**") ? (
            <strong key={i}>{p.slice(2, -2)}</strong>
          ) : (
            <span key={i}>{p}</span>
          ),
        )}
    </>
  );
}

type Props = {
  message: ChatMessageData;
  onRetry: (id: string) => void;
  onNavigate?: () => void;
};

export default function ChatMessage({ message, onRetry, onNavigate }: Props) {
  const mine = message.role === "user";
  const categories = message.suggestedCategories ?? [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={cn("flex items-end gap-2", mine && "justify-end")}
    >
      {!mine && <AssistantAvatar />}

      <div
        className={cn(
          "flex min-w-0 max-w-[85%] flex-col gap-2",
          mine && "items-end",
        )}
      >
        {message.error ? (
          <div
            role="alert"
            className="space-y-2 rounded-2xl rounded-bl-md bg-destructive/10 px-4 py-3 text-sm text-destructive"
          >
            <p className="flex items-start gap-2">
              <CircleAlert className="mt-0.5 size-4 shrink-0" />
              {message.error.text}
            </p>
            {message.error.kind === "auth" ? (
              <Button asChild size="sm" variant="outline" className="h-8">
                <Link href={ROUTES.login}>Log in</Link>
              </Button>
            ) : (
              <Button
                size="sm"
                variant="outline"
                onClick={() => onRetry(message.id)}
                className="h-8 cursor-pointer gap-1.5 border-destructive/40 bg-transparent text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                <RefreshCw /> Try again
              </Button>
            )}
          </div>
        ) : (
          <>
            {!mine && message.fallback && (
              <p
                role="status"
                className="flex items-start gap-2 rounded-xl bg-chart-2/15 px-3 py-2 text-xs"
              >
                <Info className="mt-0.5 size-3.5 shrink-0" />
                The AI is offline right now, so these are simply the closest
                matches I could find.
              </p>
            )}

            <div
              className={cn(
                "whitespace-pre-wrap wrap-break-word rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                mine
                  ? "rounded-br-md bg-primary text-primary-foreground"
                  : "rounded-bl-md bg-card text-card-foreground ring-1 ring-border",
              )}
            >
              <Rich text={message.content} />
            </div>

            {!mine && message.listings && message.listings.length > 0 && (
              <ul className="w-full space-y-2" aria-label="Suggested listings">
                {message.listings.map((l) => (
                  <li key={l._id}>
                    <ListingMiniCard listing={l} onNavigate={onNavigate} />
                  </li>
                ))}
              </ul>
            )}

            {!mine && categories.length > 0 && (
              <ul
                className="flex flex-wrap gap-2"
                aria-label="Suggested categories"
              >
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/categories/${c.slug}`}
                      onClick={onNavigate}
                      className="inline-block rounded-full border border-primary/30 bg-accent px-3 py-1 text-xs font-medium transition-colors hover:border-primary"
                    >
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </motion.div>
  );
}
