import type { Condition } from "./listing";

export type AssistantListing = {
  _id: string;
  title: string;
  price: number;
  condition?: Condition;
  location?: string;
  images?: string[];
  image?: string;
};

export type SuggestedCategory = { name: string; slug: string };

export type ChatRole = "user" | "assistant";

export type ChatError = {
  kind: "auth" | "rate" | "unavailable" | "network" | "unknown";
  text: string;
};

export type ChatMessageData = {
  id: string;
  role: ChatRole;
  content: string;
  listings?: AssistantListing[];
  /** categories the assistant suggests (Backend Guide §5.15) */
  suggestedCategories?: SuggestedCategory[];
  /** true when the AI was down and only the closest listings were returned */
  fallback?: boolean;
  error?: ChatError;
  /** the user text to resend when "Try again" is pressed */
  retryText?: string;
};

export type HistoryItem = { role: ChatRole; content: string };
