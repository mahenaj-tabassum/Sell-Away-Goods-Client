"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/constants";
import { useEscapeKey } from "@/hooks/useEscapeKey";

type SearchBarProps = {
  /** When provided, shows an X button and closes on Escape. */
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
    if (!q) return;
    router.push(`${ROUTES.browse}?search=${encodeURIComponent(q)}`);
    onSubmitted?.();
    onClose?.();
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={cn(
        "flex h-11 w-[80%] mx-auto items-center gap-2 rounded-full border-[1.5px] border-primary bg-card pl-4 pr-1.5 text-card-foreground",
        className,
      )}
    >
      <Search className="size-4.5 shrink-0 text-muted-foreground" />
      <input
        ref={inputRef}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search furniture, phones, books…"
        aria-label="Search listings"
        className="h-full min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted-foreground"
      />
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close search"
          className="cursor-pointer grid size-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <X className="size-4" />
        </button>
      )}
    </form>
  );
}
