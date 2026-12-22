"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import type { Meta } from "@/lib/api-shared";
import { cn } from "@/lib/utils";

type Props = {
  meta: Meta;
  /** Provide to use state instead of the URL (e.g. inside dialogs) */
  onPageChange?: (page: number) => void;
  param?: string;
  className?: string;
};

function pageWindow(current: number, total: number) {
  const set = new Set([1, total, current - 1, current, current + 1]);
  const nums = [...set]
    .filter((p) => p >= 1 && p <= total)
    .sort((a, b) => a - b);
  const out: (number | "gap")[] = [];
  nums.forEach((p, i) => {
    if (i > 0 && p - nums[i - 1] > 1) out.push("gap");
    out.push(p);
  });
  return out;
}

type PageItemProps = {
  page: number;
  label: string;
  /** URL mode: link target for this page */
  href: string;
  /** State mode: if provided, renders a button instead of a link */
  onPageChange?: (page: number) => void;
  active?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
};

// Declared outside PaginationBar so it is NOT re-created on every render
function PageItem({
  page,
  label,
  href,
  onPageChange,
  active,
  disabled,
  children,
}: PageItemProps) {
  const variant = active ? "default" : "ghost";

  if (disabled) {
    return (
      <span
        aria-label={label}
        aria-disabled="true"
        className={cn(
          buttonVariants({ variant: "ghost", size: "icon" }),
          "pointer-events-none opacity-40",
        )}
      >
        {children}
      </span>
    );
  }

  if (onPageChange) {
    return (
      <Button
        variant={variant}
        size="icon"
        aria-label={label}
        aria-current={active ? "page" : undefined}
        onClick={() => onPageChange(page)}
        className="cursor-pointer"
      >
        {children}
      </Button>
    );
  }

  return (
    <Link
      href={href}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className={buttonVariants({ variant, size: "icon" })}
    >
      {children}
    </Link>
  );
}

export default function PaginationBar({
  meta,
  onPageChange,
  param = "page",
  className,
}: Props) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (meta.totalPages <= 1) return null;

  const hrefFor = (page: number) => {
    const q = new URLSearchParams(searchParams.toString());
    if (page <= 1) q.delete(param);
    else q.set(param, String(page));
    const s = q.toString();
    return s ? `${pathname}?${s}` : pathname;
  };

  const from = (meta.page - 1) * meta.limit + 1;
  const to = Math.min(meta.page * meta.limit, meta.total);

  return (
    <nav
      aria-label="Pagination"
      className={cn(
        "flex flex-col items-center justify-between gap-3 sm:flex-row",
        className,
      )}
    >
      <p className="text-sm text-muted-foreground">
        Showing {from}–{to} of {meta.total}
      </p>
      <div className="flex items-center gap-1">
        <PageItem
          page={meta.page - 1}
          href={hrefFor(meta.page - 1)}
          onPageChange={onPageChange}
          label="Previous page"
          disabled={!meta.hasPrevPage}
        >
          <ChevronLeft />
        </PageItem>

        {pageWindow(meta.page, meta.totalPages).map((p, i) =>
          p === "gap" ? (
            <span
              key={`gap-${i}`}
              className="grid size-8 place-items-center text-muted-foreground"
            >
              …
            </span>
          ) : (
            <PageItem
              key={p}
              page={p}
              href={hrefFor(p)}
              onPageChange={onPageChange}
              label={`Page ${p}`}
              active={p === meta.page}
            >
              {p}
            </PageItem>
          ),
        )}

        <PageItem
          page={meta.page + 1}
          href={hrefFor(meta.page + 1)}
          onPageChange={onPageChange}
          label="Next page"
          disabled={!meta.hasNextPage}
        >
          <ChevronRight />
        </PageItem>
      </div>
    </nav>
  );
}
