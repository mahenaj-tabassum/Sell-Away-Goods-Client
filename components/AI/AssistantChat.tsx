"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, Eraser, ShieldCheck, X } from "lucide-react";
import AssistantArt from "@/components/illustrations/AssistantArt";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useApiQuery } from "@/hooks/useApiQuery";
import type { useAssistantChat } from "@/hooks/useAssistantChat";
import { SITE } from "@/lib/constants";
import { getStarters } from "@/services/assistant";
import AssistantAvatar from "./AssistantAvatar";
import ChatMessage from "./ChatMessage";
import TypingIndicator from "./TypingIndicator";

const FALLBACK_STARTERS = [
  "I need a used iPhone under 30,000 BDT in Dhaka",
  "What does 'like-new' condition mean?",
  "How do I pay safely on Sell Away Goods?",
  "How do I become a seller?",
  "What happens if I want a refund?",
  "Show me cheap furniture",
];

type Props = {
  chat: ReturnType<typeof useAssistantChat>;
  onClose: () => void;
};

export default function AssistantChat({ chat, onClose }: Props) {
  const { messages, loading, send, retry, clear } = chat;
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const starters = useApiQuery("assistant-starters", getStarters);
  const chips = starters.data?.length ? starters.data : FALLBACK_STARTERS;

  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 250);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [messages, loading]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || loading) return;
    send(text);
    setText("");
  };

  // on phones, close the panel when a listing is opened
  const onNavigate = () => {
    if (window.innerWidth < 640) onClose();
  };

  return (
    <motion.section
      role="dialog"
      aria-label={SITE.assistantName}
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.97 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-x-2 bottom-2 top-2 z-[55] flex origin-bottom-right flex-col overflow-hidden rounded-2xl border bg-background shadow-xl sm:inset-x-auto sm:top-auto sm:right-4 sm:bottom-24 sm:z-40 sm:h-[min(36rem,calc(100dvh-11.25rem))] sm:w-[24rem]"
    >
      {/* header */}
      <header className="flex items-center gap-3 border-b bg-hero px-4 py-3">
        <AssistantAvatar className="size-9" />
        <div className="min-w-0 flex-1">
          <h2 className="truncate font-heading text-base font-semibold">
            {SITE.assistantName}
          </h2>
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <ShieldCheck className="size-3.5 text-primary" /> Real listings only
          </p>
        </div>
        {messages.length > 0 && (
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Clear conversation"
            onClick={clear}
            disabled={loading}
            className="cursor-pointer"
          >
            <Eraser />
          </Button>
        )}
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Close assistant"
          onClick={onClose}
          className="cursor-pointer"
        >
          <X />
        </Button>
      </header>

      {/* messages */}
      <div
        className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
        aria-live="polite"
      >
        {messages.length === 0 ? (
          <div className="flex flex-col items-center text-center">
            <div className="w-36">
              <AssistantArt />
            </div>
            <h3 className="mt-2 font-heading text-lg font-semibold">
              Hi! What are you looking for?
            </h3>
            <p className="mt-1 max-w-xs text-pretty text-sm text-muted-foreground">
              Describe an item, a budget or a place, or ask how buying and
              selling works.
            </p>
            <div className="mt-6 w-full max-w-sm">
              <p className="mb-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Try asking
              </p>

              <ul className="grid grid-cols-1 gap-2">
                {chips.map((s, index) => (
                  <li key={s}>
                    <button
                      type="button"
                      onClick={() => send(s)}
                      disabled={loading}
                      className="group flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border border-border/70 bg-card/70 px-3.5 py-2.5 text-left text-sm font-medium text-foreground shadow-sm transition-colors duration-200 hover:border-primary/50 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:pointer-events-none disabled:opacity-50"
                    >
                      <span className="min-w-0 flex-1 leading-relaxed">
                        {s}
                      </span>

                      <ArrowUp className="size-4 shrink-0 -rotate-45 text-muted-foreground transition-colors duration-200 group-hover:text-primary" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          messages.map((m) => (
            <ChatMessage
              key={m.id}
              message={m}
              onRetry={retry}
              onNavigate={onNavigate}
            />
          ))
        )}
        {loading && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      {/* input */}
      <form onSubmit={submit} className="border-t bg-card p-3">
        <div className="flex items-center gap-2">
          <Input
            ref={inputRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={500}
            placeholder="e.g. used phone under 30000 in Dhaka"
            aria-label="Message the assistant"
            className="h-11 rounded-full border-primary bg-background px-4 md:text-sm"
          />
          <Button
            type="submit"
            size="icon-lg"
            aria-label="Send message"
            disabled={loading || !text.trim()}
            className="size-11 shrink-0 cursor-pointer rounded-full bg-sun text-sun-foreground hover:bg-sun/90"
          >
            <ArrowUp className="size-5" />
          </Button>
        </div>
        <p className="mt-2 text-center text-[11px] text-muted-foreground">
          The assistant only suggests listings that exist on the marketplace.
        </p>
      </form>
    </motion.section>
  );
}
