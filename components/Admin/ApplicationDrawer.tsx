"use client";

import { useState } from "react";
import { Check, X, Trash2 } from "lucide-react";
import StatusBadge from "@/components/Dashboard/Shared/StatusBadge";
import ConfirmDialog from "@/components/Shared/ConfirmDialog";
import ErrorState from "@/components/Shared/ErrorState";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAction } from "@/hooks/useAction";
import { useApiQuery } from "@/hooks/useApiQuery";
import { personOf } from "@/lib/admin-utils";
import { fmtDate } from "@/lib/order-utils";
import {
  approveApplication,
  getApplication,
  rejectApplication,
  deleteApplication,
} from "@/services/admin";
import DetailList from "./DetailList";
import DocumentViewer from "./DocumentViewer";
import EntityDrawer from "./EntityDrawer";
import PersonCell from "./PersonCell";

type Props = { id: string; onClose: () => void; onDone: () => void };

export default function ApplicationDrawer({ id, onClose, onDone }: Props) {
  const q = useApiQuery(`admin-application:${id}`, () => getApplication(id));
  const [dialog, setDialog] = useState<"approve" | "reject" | "delete" | null>(
    null,
  );
  const done = () => {
    onDone();
    onClose();
  };
  const run = useAction(done);

  const app = q.data?.application;
  const applicant = personOf(app?.userId as never, app?.user as never);
  const pending = app?.status === "pending";
  const reason = app?.rejectionReason ?? app?.reason ?? app?.adminNote;

  const footer = app && (
    <>
      {!applicant ? (
        <Button
          variant="destructive"
          onClick={() => setDialog("delete")}
          className="cursor-pointer gap-1.5"
        >
          <Trash2 className="h-4 w-4" />
          Delete application
        </Button>
      ) : pending ? (
        <>
          <Button
            onClick={() => setDialog("approve")}
            className="cursor-pointer gap-1.5"
          >
            <Check /> Approve
          </Button>

          <Button
            variant="destructive"
            onClick={() => setDialog("reject")}
            className="cursor-pointer gap-1.5"
          >
            <X /> Reject
          </Button>
        </>
      ) : null}
    </>
  );
  return (
    <>
      <EntityDrawer
        title="Seller application"
        description={app?.businessName}
        onClose={onClose}
        footer={footer}
      >
        {q.loading && !app ? (
          <div className="space-y-4">
            <Skeleton className="h-16 rounded-xl" />
            <Skeleton className="h-72 rounded-xl" />
          </div>
        ) : !app ? (
          <ErrorState message={q.error} onRetry={q.refetch} />
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <PersonCell
                name={applicant?.name}
                sub={applicant?.email}
                image={applicant?.profileImage}
              />
              <StatusBadge status={app.status} />
            </div>
            <DetailList
              items={[
                ["Business name", app.businessName || "—"],
                ["Submitted", fmtDate(app.createdAt)],
                ...(app.reviewedAt
                  ? ([["Reviewed", fmtDate(app.reviewedAt)]] as [
                      string,
                      string,
                    ][])
                  : []),
              ]}
            />
            {reason && app.status === "rejected" && (
              <p className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
                <strong>Rejected: </strong>
                {reason}
              </p>
            )}
            <div className="space-y-1.5">
              <h4 className="text-sm font-semibold">About the business</h4>
              <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                {app.businessDescription || "—"}
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="text-sm font-semibold">NID / business document</h4>
              <DocumentViewer reference={app.nidOrDocument} />
            </div>
            {q.data!.previous.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-sm font-semibold">Previous applications</h4>
                <ul className="divide-y rounded-xl border text-sm">
                  {q.data!.previous.map((p) => (
                    <li
                      key={p._id}
                      className="flex items-center justify-between px-4 py-2.5"
                    >
                      <span>{fmtDate(p.createdAt)}</span>
                      <StatusBadge status={p.status} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </EntityDrawer>

      <ConfirmDialog
        open={dialog === "approve"}
        onOpenChange={(o) => !o && setDialog(null)}
        title="Approve this seller?"
        description="They get access to the seller dashboard and can start creating listings. They are notified right away."
        confirmLabel="Approve seller"
        onConfirm={run(() => approveApplication(id), "Seller approved")}
      />
      <ConfirmDialog
        open={dialog === "reject"}
        onOpenChange={(o) => !o && setDialog(null)}
        destructive
        title="Reject this application?"
        description="The applicant stays a regular user and sees your reason. They can apply again."
        confirmLabel="Reject application"
        reason={{
          label: "Reason for rejection",
          placeholder: "e.g. The ID photo is unreadable…",
        }}
        onConfirm={(reason) =>
          run(
            () => rejectApplication(id, reason ?? ""),
            "Application rejected",
          )()
        }
      />

      <ConfirmDialog
        open={dialog === "delete"}
        onOpenChange={(o) => !o && setDialog(null)}
        destructive
        title="Delete this application?"
        description="The applicant account no longer exists. This will permanently delete the seller application."
        confirmLabel="Delete application"
        onConfirm={run(() => deleteApplication(id), "Application deleted")}
      />
    </>
  );
}
