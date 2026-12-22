"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/constants";
import { useEscapeKey } from "@/hooks/useEscapeKey";

type SearchBarProps = {
  /** When provided, shows a close button and closes on Escape. */
  onClose?: () => void;
  /** Called after a search is submitted (e.g. to close the mobile menu). */
  onSubmitted?: () => void;
  autoFocus?: boolean;
  className?: string;
};

export default function SearchBar({
  onClose,
  onSubmitted,
  autoFocus,
  className,
}: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEscapeKey(onClose);

  useEffect(() => {
    if (!autoFocus) return;
    const t = setTimeout(() => inputRef.current?.focus(), 250); // after the swap animation
    return () => clearTimeout(t);
  }, [autoFocus]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) {
      inputRef.current?.focus();
      return;
    }
    router.push(`${ROUTES.browse}?search=${encodeURIComponent(q)}`);
    inputRef.current?.blur(); // dismiss the mobile keyboard
    onSubmitted?.();
    onClose?.();
  };

  const handleClear = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={cn(
        "flex h-11 w-full items-center gap-2 rounded-full border border-border bg-card pl-4 pr-1 text-card-foreground",
        "transition-[border-color,box-shadow] duration-200",
        "hover:border-primary/50",
        "focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/15",
        "sm:h-12 sm:pl-5",
        className,
      )}
    >
      <input
        ref={inputRef}
        type="search"
        enterKeyHint="search"
        autoComplete="off"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search furniture, phones, books…"
        aria-label="Search listings"
        className={cn(
          "h-full min-w-0 flex-1 bg-transparent text-base outline-none sm:text-[15px]",
          "placeholder:text-muted-foreground/80",
          // hide the native WebKit clear/cancel icon — we render our own
          "appearance-none [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden",
        )}
      />

      {query && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <X className="size-3.5" />
        </button>
      )}

      <button
        type="submit"
        aria-label="Search"
        className={cn(
          "grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground",
          "transition-all duration-200 hover:bg-accent active:scale-95",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-card",
          "sm:size-10",
        )}
      >
        <Search aria-hidden="true" className="size-[18px]" />
      </button>

      {onClose && (
        <>
          <span aria-hidden="true" className="h-5 w-px shrink-0 bg-border" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="mr-0.5 grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <X className="size-4" />
          </button>
        </>
      )}
    </form>
  );
}
