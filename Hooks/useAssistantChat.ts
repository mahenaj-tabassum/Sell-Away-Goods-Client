"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { describeError, sendMessage } from "@/services/assistant";
import type { ChatMessageData, HistoryItem } from "@/types/assistant";

const HISTORY_LIMIT = 6; // last ~6 messages go to the backend (API allows max 10)
const HISTORY_MAX_CHARS = 1500; // API rejects history[].content longer than this

const toHistory = (list: ChatMessageData[]): HistoryItem[] =>
  list
    .filter((m) => !m.error && m.content)
    .slice(-HISTORY_LIMIT)
    .map((m) => ({
      role: m.role,
      content: m.content.slice(0, HISTORY_MAX_CHARS),
    }));

export function useAssistantChat() {
  const [messages, setMessages] = useState<ChatMessageData[]>([]);
  const [loading, setLoading] = useState(false);
  const busy = useRef(false); // blocks double sends before React re-renders
  const ref = useRef(messages);

  useEffect(() => {
    ref.current = messages;
  });

  const run = useCallback(async (text: string, history: HistoryItem[]) => {
    setLoading(true);
    try {
      const r = await sendMessage(text, history);
      setMessages((m) => [
        ...m,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content:
            r.reply || "Sorry, I couldn't find an answer. Try rephrasing.",
          listings: r.listings,
          suggestedCategories: r.suggestedCategories,
          fallback: r.fallback,
        },
      ]);
    } catch (e) {
      setMessages((m) => [
        ...m,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: "",
          error: describeError(e),
          retryText: text,
        },
      ]);
    } finally {
      setLoading(false);
      busy.current = false;
    }
  }, []);

  const send = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text || busy.current) return;
      busy.current = true;
      const history = toHistory(ref.current); // before the new message
      setMessages((m) => [
        ...m,
        { id: crypto.randomUUID(), role: "user", content: text },
      ]);
      void run(text, history);
    },
    [run],
  );

  const retry = useCallback(
    (errorId: string) => {
      if (busy.current) return;
      const cur = ref.current;
      const err = cur.find((m) => m.id === errorId);
      if (!err?.retryText) return;
      busy.current = true;
      const rest = cur.filter((m) => m.id !== errorId);
      setMessages(rest);
      void run(err.retryText, toHistory(rest.slice(0, -1))); // rest ends with the user's message
    },
    [run],
  );

  const clear = useCallback(() => {
    if (busy.current) return;
    setMessages([]);
  }, []);

  return { messages, loading, send, retry, clear };
}
