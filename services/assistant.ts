import { api, ApiError } from "@/lib/api";
import type {
  AssistantListing,
  ChatError,
  HistoryItem,
  SuggestedCategory,
} from "@/types/assistant";

// handleErrors:false so a guest never gets redirected to /login by the global handler
const opts = {
  auth: false,
  handleErrors: false,
} as const;

type StartersPayload = {
  prompts?: unknown[]; // Backend Guide §5.15: data.prompts[]
  starters?: unknown[]; // older name, kept as a fallback
};

export async function getStarters(): Promise<string[]> {
  const d = await api<unknown>("/assistant/starters", opts);
  const raw: unknown[] = Array.isArray(d)
    ? d
    : ((d as StartersPayload)?.prompts ??
      (d as StartersPayload)?.starters ??
      []);

  return raw
    .map((x) =>
      typeof x === "string"
        ? x
        : ((x as { text?: string; prompt?: string })?.text ??
          (x as { prompt?: string })?.prompt),
    )
    .filter((s): s is string => !!s)
    .slice(0, 4);
}

export type AssistantReply = {
  reply: string;
  listings: AssistantListing[];
  suggestedCategories: SuggestedCategory[];
  fallback: boolean;
};

export async function sendMessage(
  message: string,
  history: HistoryItem[],
): Promise<AssistantReply> {
  const d = await api<{
    reply?: string;
    message?: string;
    answer?: string;
    listings?: AssistantListing[];
    suggestedCategories?: { name?: string; slug?: string }[];
    fallback?: boolean;
  }>("/assistant/chat", {
    ...opts,
    method: "POST",
    body: JSON.stringify({ message, history }),
  });

  const suggestedCategories = (
    Array.isArray(d.suggestedCategories) ? d.suggestedCategories : []
  )
    .filter((c): c is SuggestedCategory => !!c?.name && !!c?.slug)
    .slice(0, 4);

  return {
    reply: d.reply ?? d.message ?? d.answer ?? "",
    listings: Array.isArray(d.listings) ? d.listings.slice(0, 5) : [],
    suggestedCategories,
    fallback: d.fallback === true,
  };
}

/** Turns any failure into friendly text. 429 / 502 / 503 / 504 are handled separately. */
export function describeError(e: unknown): ChatError {
  if (e instanceof ApiError) {
    if (e.status === 401)
      return {
        kind: "auth",
        text: "Please log in to chat with the assistant.",
      };
    if (e.status === 429)
      return {
        kind: "rate",
        text: "You're sending messages too fast. Please wait a minute and try again.",
      };
    if ([502, 503, 504].includes(e.status))
      return {
        kind: "unavailable",
        text: "The assistant is taking a short break. Please try again in a moment.",
      };
    if (e.status === 0)
      return {
        kind: "network",
        text: "We couldn't reach the server. Check your connection and try again.",
      };
    return { kind: "unknown", text: e.message };
  }
  return { kind: "unknown", text: "Something went wrong. Please try again." };
}
