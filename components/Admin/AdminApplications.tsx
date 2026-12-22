"use client";

import { useState } from "react";
import { FileSearch } from "lucide-react";
import StatusBadge from "@/components/Dashboard/Shared/StatusBadge";
import DataTable, { type Column } from "@/components/Shared/DataTable";
import FilterSelect from "@/components/Shared/FilterSelect";
import { Button } from "@/components/ui/button";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useQueryParams } from "@/hooks/useQueryParams";
import { fv, personOf, withCounts } from "@/lib/admin-utils";
import { fmtDate } from "@/lib/order-utils";
import { getApplications } from "@/services/admin";
import type { RawApplication } from "@/types/admin";
import ApplicationDrawer from "./ApplicationDrawer";
import PersonCell from "./PersonCell";

export default function AdminApplications() {
  const { searchParams: sp, update } = useQueryParams();
  const status = sp.get("appStatus") ?? "pending";
  const search = sp.get("search") ?? "";
  const page = Math.max(1, Number(sp.get("page")) || 1);
  const [viewId, setViewId] = useState<string | null>(null);

  const q = useApiQuery(`admin-apps:${status}:${search}:${page}`, () =>
    getApplications({
      status: fv(status),
      search: search || undefined,
      page,
      limit: 10,
    }),
  );

  const columns: Column<RawApplication>[] = [
    {
      key: "applicant",
      header: "Applicant",
      cell: (a) => {
        const p = personOf(a.userId as never, a.user as never);
        return (
          <PersonCell name={p?.name} sub={p?.email} image={p?.profileImage} />
        );
      },
    },
    {
      key: "biz",
      header: "Business",
      cell: (a) => (
        <span className="block max-w-44 truncate">{a.businessName || "—"}</span>
      ),
    },
    {
      key: "doc",
      header: "Document",
      cell: (a) =>
        a.nidOrDocument ? (
          <span className="text-xs text-primary">Uploaded</span>
        ) : (
          <span className="text-xs text-destructive">Missing</span>
        ),
    },
    {
      key: "status",
      header: "Status",
      cell: (a) => <StatusBadge status={a.status} />,
    },
    {
      key: "date",
      header: "Submitted",
      cell: (a) => (
        <span className="text-muted-foreground">{fmtDate(a.createdAt)}</span>
      ),
    },
    {
      key: "action",
      header: <span className="block text-right">Action</span>,
      cell: (a) => (
        <div className="flex justify-end">
          <Button
            size="sm"
            variant={a.status === "pending" ? "default" : "outline"}
            onClick={() => setViewId(a._id)}
            className="cursor-pointer gap-1.5"
          >
            <FileSearch /> {a.status === "pending" ? "Review" : "View"}
          </Button>
        </div>
      ),
    },
  ];

  return (
    <>
      <DataTable
        columns={columns}
        rows={q.data?.applications}
        rowKey={(a) => a._id}
        isLoading={q.loading && !q.data}
        error={!q.data ? q.error : null}
        onRetry={q.refetch}
        minWidth={760}
        search={{
          value: search,
          onChange: (v) => update({ search: v }),
          placeholder: "Search applicant or business…",
        }}
        filters={
          <FilterSelect
            label="Filter by status"
            value={status}
            options={withCounts(
              ["pending", "approved", "rejected"],
              q.data?.counts,
            )}
            onChange={(v) => update({ appStatus: v === "pending" ? null : v })}
          />
        }
        meta={q.data?.meta}
        empty={{
          title:
            status === "pending"
              ? "No pending applications"
              : "No applications found",
          description: "New seller applications will appear here.",
        }}
      />
      {viewId && (
        <ApplicationDrawer
          key={viewId}
          id={viewId}
          onClose={() => setViewId(null)}
          onDone={q.refetch}
        />
      )}
    </>
  );
}
