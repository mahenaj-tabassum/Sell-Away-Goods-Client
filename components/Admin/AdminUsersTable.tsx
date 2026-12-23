"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Ban, Boxes, Eye, ShieldCheck, Store } from "lucide-react";
import StatusBadge from "@/components/Dashboard/Shared/StatusBadge";
import DataTable, { type Column } from "@/components/Shared/DataTable";
import FilterSelect from "@/components/Shared/FilterSelect";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useQueryParams } from "@/hooks/useQueryParams";
import { fv } from "@/lib/admin-utils";
import { fmtDate } from "@/lib/order-utils";
import { getAdminUsers } from "@/services/admin";
import type { AdminUser } from "@/types/admin";
import PersonCell from "./PersonCell";
import RowMenu from "./RowMenu";
import UserActionDialogs, { type UserActionTarget } from "./UserActionDialogs";
import UserDrawer from "./UserDrawer";

const ROLES = [
  { value: "all", label: "All roles" },
  { value: "user", label: "Users" },
  { value: "seller", label: "Sellers" },
  { value: "admin", label: "Admins" },
];
const SELLER_STATUS = [
  { value: "all", label: "Any seller status" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];
const BANNED = [
  { value: "all", label: "Banned: any" },
  { value: "true", label: "Banned" },
  { value: "false", label: "Not banned" },
];

export default function AdminUsersTable({
  sellersOnly = false,
}: {
  sellersOnly?: boolean;
}) {
  const router = useRouter();
  const { searchParams: sp, update } = useQueryParams();
  const role = sellersOnly ? "seller" : (sp.get("role") ?? "all");
  const sellerStatus = sp.get("sellerStatus") ?? "all";
  const banned = sp.get("isBanned") ?? "all";
  const search = sp.get("search") ?? "";
  const page = Math.max(1, Number(sp.get("page")) || 1);

  const q = useApiQuery(
    `admin-users:${[role, sellerStatus, banned, search, page].join(":")}`,
    () =>
      getAdminUsers({
        role: fv(role),
        sellerStatus: fv(sellerStatus),
        isBanned: fv(banned),
        search: search || undefined,
        page,
        limit: 10,
      }),
  );

  const [viewId, setViewId] = useState<string | null>(null);
  const [target, setTarget] = useState<UserActionTarget>(null);
  const pick = (kind: "ban" | "unban" | "promote", user: AdminUser) => {
    setViewId(null);
    setTarget({ kind, user });
  };

  const columns: Column<AdminUser>[] = [
    {
      key: "user",
      header: sellersOnly ? "Seller" : "User",
      cell: (u) => (
        <PersonCell name={u.name} sub={u.email} image={u.profileImage} />
      ),
    },
    ...(sellersOnly
      ? ([
          {
            key: "biz",
            header: "Business",
            cell: (u: AdminUser) => (
              <span className="block max-w-40 truncate">
                {u.businessName || "—"}
              </span>
            ),
          },
        ] as Column<AdminUser>[])
      : ([
          {
            key: "role",
            header: "Role",
            cell: (u: AdminUser) => (
              <span className="capitalize">{u.role}</span>
            ),
          },
        ] as Column<AdminUser>[])),
    {
      key: "status",
      header: "Status",
      cell: (u) => (
        <div className="flex flex-wrap gap-1">
          {u.role === "seller" && u.sellerStatus ? (
            <StatusBadge status={u.sellerStatus} />
          ) : (
            !u.isBanned && (
              <span className="text-xs text-muted-foreground">Active</span>
            )
          )}
          {u.isBanned && <StatusBadge status="banned" />}
        </div>
      ),
    },
    {
      key: "joined",
      header: "Joined",
      cell: (u) => (
        <span className="text-muted-foreground">{fmtDate(u.createdAt)}</span>
      ),
    },
    {
      key: "actions",
      header: <span className="block text-right">Actions</span>,
      cell: (u) => (
        <div className="flex justify-end">
          <RowMenu
            label={`Actions for ${u.name}`}
            actions={[
              {
                label: "View details",
                icon: Eye,
                onSelect: () => setViewId(u._id),
              },
              {
                label: "View listings",
                icon: Boxes,
                onSelect: () =>
                  router.push(
                    `/dashboard/admin/listings?status=all&sellerId=${u._id}`,
                  ),
                hidden: u.role !== "seller",
              },
              {
                label:
                  u.role === "seller"
                    ? "Approve as seller"
                    : "Promote to seller",
                icon: Store,
                onSelect: () => pick("promote", u),
                hidden: !(
                  u.role === "user" ||
                  (u.role === "seller" && u.sellerStatus !== "approved")
                ),
              },
              {
                label: "Unban user",
                icon: ShieldCheck,
                onSelect: () => pick("unban", u),
                hidden: !u.isBanned || u.role === "admin",
              },
              {
                label: "Ban user",
                icon: Ban,
                destructive: true,
                onSelect: () => pick("ban", u),
                hidden: !!u.isBanned || u.role === "admin",
              },
            ]}
          />
        </div>
      ),
    },
  ];

  return (
    <>
      <DataTable
        columns={columns}
        rows={q.data?.users}
        rowKey={(u) => u._id}
        isLoading={q.loading && !q.data}
        error={!q.data ? q.error : null}
        onRetry={q.refetch}
        minWidth={720}
        search={{
          value: search,
          onChange: (v) => update({ search: v }),
          placeholder: "Search name or email…",
        }}
        filters={
          <>
            {!sellersOnly && (
              <FilterSelect
                label="Filter by role"
                value={role}
                options={ROLES}
                onChange={(v) => update({ role: v === "all" ? null : v })}
              />
            )}
            <FilterSelect
              label="Filter by seller status"
              value={sellerStatus}
              options={SELLER_STATUS}
              onChange={(v) => update({ sellerStatus: v === "all" ? null : v })}
            />
            <FilterSelect
              label="Filter by banned"
              value={banned}
              options={BANNED}
              onChange={(v) => update({ isBanned: v === "all" ? null : v })}
            />
          </>
        }
        meta={q.data?.meta}
        empty={{
          title: sellersOnly ? "No sellers found" : "No users found",
          description: "Try a different search or filter.",
        }}
      />
      {viewId && (
        <UserDrawer
          key={viewId}
          id={viewId}
          onClose={() => setViewId(null)}
          onAction={pick}
        />
      )}
      <UserActionDialogs
        target={target}
        onClose={() => setTarget(null)}
        onDone={q.refetch}
      />
    </>
  );
}
