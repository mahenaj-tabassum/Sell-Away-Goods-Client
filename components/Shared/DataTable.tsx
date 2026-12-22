"use client";

import { Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Meta } from "@/lib/api-shared";
import { cn } from "@/lib/utils";
import DebouncedInput from "./DebouncedInput";
import EmptyState from "./EmptyState";
import ErrorState from "./ErrorState";
import PaginationBar from "./PaginationBar";
import { TableSkeleton } from "./Skeletons";

export type Column<T> = {
  key: string;
  header: React.ReactNode;
  cell: (row: T) => React.ReactNode;
  className?: string;
  headClassName?: string;
};

type Props<T> = {
  columns: Column<T>[];
  rows?: T[];
  rowKey: (row: T) => string;
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  search?: {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
  };
  /** Selects, date pickers… rendered next to the search box */
  filters?: React.ReactNode;
  meta?: Meta;
  /** Omit to use ?page= in the URL */
  onPageChange?: (page: number) => void;
  empty?: {
    title: string;
    description?: string;
    action?: { label: string; href: string };
  };
  minWidth?: number;
  className?: string;
};

export default function DataTable<T>({
  columns,
  rows,
  rowKey,
  isLoading,
  error,
  onRetry,
  search,
  filters,
  meta,
  onPageChange,
  empty,
  minWidth = 720,
  className,
}: Props<T>) {
  return (
    <Card className={cn("gap-0 py-0", className)}>
      {(search || filters) && (
        <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center">
          {search && (
            <div className="relative w-full sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <DebouncedInput
                type="search"
                value={search.value}
                onValueChange={search.onChange}
                placeholder={search.placeholder ?? "Search…"}
                aria-label="Search table"
                className="h-10 rounded-lg pl-9"
              />
            </div>
          )}
          {filters && (
            <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
              {filters}
            </div>
          )}
        </div>
      )}

      {isLoading ? (
        <TableSkeleton cols={columns.length} />
      ) : error ? (
        <div className="p-4">
          <ErrorState
            message={error}
            onRetry={onRetry}
            className="border-0 shadow-none ring-0"
          />
        </div>
      ) : !rows || rows.length === 0 ? (
        <div className="p-4">
          <EmptyState
            title={empty?.title ?? "Nothing here yet"}
            description={empty?.description}
            action={empty?.action}
            compact
          />
        </div>
      ) : (
        <Table style={{ minWidth }}>
          <TableHeader>
            <TableRow>
              {columns.map((c, i) => (
                <TableHead
                  key={c.key}
                  className={cn(
                    i === 0 && "pl-6",
                    i === columns.length - 1 && "pr-6",
                    c.headClassName,
                  )}
                >
                  {c.header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={rowKey(row)}>
                {columns.map((c, i) => (
                  <TableCell
                    key={c.key}
                    className={cn(
                      "py-3",
                      i === 0 && "pl-6",
                      i === columns.length - 1 && "pr-6",
                      c.className,
                    )}
                  >
                    {c.cell(row)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {meta && meta.totalPages > 1 && !isLoading && (
        <div className="border-t px-6 py-4">
          <PaginationBar meta={meta} onPageChange={onPageChange} />
        </div>
      )}
    </Card>
  );
}
