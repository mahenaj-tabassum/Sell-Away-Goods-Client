"use client";

import { useState } from "react";
import { Pencil, Plus, Power, PowerOff, Trash2 } from "lucide-react";
import { toast } from "react-toastify";
import StatusBadge from "@/components/Dashboard/Shared/StatusBadge";
import ConfirmDialog from "@/components/Shared/ConfirmDialog";
import DataTable, { type Column } from "@/components/Shared/DataTable";
import FilterSelect from "@/components/Shared/FilterSelect";
import Thumb from "@/components/Shared/Thumb";
import { Button } from "@/components/ui/button";
import { useAction } from "@/hooks/useAction";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useQueryParams } from "@/hooks/useQueryParams";
import { ApiError } from "@/lib/api";
import { fv } from "@/lib/admin-utils";
import { ctaClass } from "@/lib/button-styles";
import { fmtDate } from "@/lib/order-utils";
import { cn } from "@/lib/utils";
import {
  activateCategory,
  deactivateCategory,
  deleteCategory,
  getAdminCategories,
} from "@/services/admin";
import type { Category } from "@/types/category";
import CategoryDialog from "./CategoryDialog";

const ACTIVE = [
  { value: "all", label: "All categories" },
  { value: "true", label: "Active" },
  { value: "false", label: "Inactive" },
];

export default function AdminCategories() {
  const { searchParams: sp, update } = useQueryParams();
  const active = sp.get("isActive") ?? "all";
  const search = sp.get("search") ?? "";
  const page = Math.max(1, Number(sp.get("page")) || 1);

  const q = useApiQuery(`admin-cats:${active}:${search}:${page}`, () =>
    getAdminCategories({
      isActive: fv(active),
      search: search || undefined,
      page,
      limit: 10,
    }),
  );
  const run = useAction(q.refetch);

  const [form, setForm] = useState<{ category?: Category } | null>(null);
  const [del, setDel] = useState<Category | null>(null);
  const [suggest, setSuggest] = useState<Category | null>(null); // delete blocked: offer Deactivate

  const toggle = (c: Category) =>
    run(
      () => (c.isActive ? deactivateCategory(c._id) : activateCategory(c._id)),
      c.isActive ? "Category deactivated" : "Category activated",
    )().catch(() => {});

  const columns: Column<Category>[] = [
    {
      key: "cat",
      header: "Category",
      cell: (c) => (
        <div className="flex items-center gap-3">
          <Thumb src={c.image ?? undefined} />
          <div className="min-w-0">
            <p className="max-w-52 truncate font-medium">{c.name}</p>
            <p className="max-w-52 truncate text-xs text-muted-foreground">
              /{c.slug}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "desc",
      header: "Description",
      cell: (c) => (
        <span className="block max-w-56 truncate text-muted-foreground">
          {c.description || "—"}
        </span>
      ),
    },
    { key: "count", header: "Listings", cell: (c) => c.listingsCount ?? 0 },
    {
      key: "status",
      header: "Status",
      cell: (c) => <StatusBadge status={c.isActive ? "active" : "inactive"} />,
    },
    {
      key: "date",
      header: "Created",
      cell: (c) => (
        <span className="text-muted-foreground">
          {c.createdAt ? fmtDate(c.createdAt) : "—"}
        </span>
      ),
    },
    {
      key: "actions",
      header: <span className="block text-right">Actions</span>,
      cell: (c) => (
        <div className="flex justify-end gap-1">
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label={`Edit ${c.name}`}
            onClick={() => setForm({ category: c })}
            className="cursor-pointer"
          >
            <Pencil />
          </Button>
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label={
              c.isActive ? `Deactivate ${c.name}` : `Activate ${c.name}`
            }
            onClick={() => toggle(c)}
            className="cursor-pointer"
          >
            {c.isActive ? <PowerOff /> : <Power />}
          </Button>
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label={`Delete ${c.name}`}
            onClick={() => setDel(c)}
            className="cursor-pointer text-destructive hover:text-destructive"
          >
            <Trash2 />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <>
      <div className="mb-4 flex justify-end">
        <Button
          onClick={() => setForm({})}
          className={cn(ctaClass, "h-11 cursor-pointer gap-2")}
        >
          <Plus /> New category
        </Button>
      </div>

      <DataTable
        columns={columns}
        rows={q.data?.categories}
        rowKey={(c) => c._id}
        isLoading={q.loading && !q.data}
        error={!q.data ? q.error : null}
        onRetry={q.refetch}
        minWidth={820}
        search={{
          value: search,
          onChange: (v) => update({ search: v }),
          placeholder: "Search categories…",
        }}
        filters={
          <FilterSelect
            label="Filter by status"
            value={active}
            options={ACTIVE}
            onChange={(v) => update({ isActive: v === "all" ? null : v })}
          />
        }
        meta={q.data?.meta}
        empty={{
          title: "No categories yet",
          description: "Create the first category so sellers can list items.",
        }}
      />

      {form && (
        <CategoryDialog
          key={form.category?._id ?? "new"}
          category={form.category}
          onClose={() => setForm(null)}
          onSaved={q.refetch}
        />
      )}

      <ConfirmDialog
        open={!!del}
        onOpenChange={(o) => !o && setDel(null)}
        destructive
        title={`Delete “${del?.name}”?`}
        description="This permanently deletes the category. It can't be deleted while listings are attached to it."
        confirmLabel="Delete category"
        onConfirm={async () => {
          try {
            await deleteCategory(del!._id);
            toast.success("Category deleted");
            q.refetch();
          } catch (e) {
            if (e instanceof ApiError && e.code === "CATEGORY_HAS_LISTINGS") {
              setSuggest(del); // close this dialog and propose Deactivate instead
              return;
            }
            toast.error(
              e instanceof ApiError
                ? e.message
                : "Could not delete the category.",
            );
            throw e;
          }
        }}
      />
      <ConfirmDialog
        open={!!suggest}
        onOpenChange={(o) => !o && setSuggest(null)}
        title="This category has listings"
        description={`“${suggest?.name}” can't be deleted while listings use it. Deactivate it instead? It disappears for buyers, and existing listings stay intact.`}
        confirmLabel="Deactivate instead"
        onConfirm={run(
          () => deactivateCategory(suggest!._id),
          "Category deactivated",
        )}
      />
    </>
  );
}
