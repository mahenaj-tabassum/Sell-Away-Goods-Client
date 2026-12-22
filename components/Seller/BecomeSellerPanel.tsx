"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { CircleAlert, Clock } from "lucide-react";
import StatusBadge from "@/components/Dashboard/Shared/StatusBadge";
import ErrorState from "@/components/Shared/ErrorState";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useApiQuery } from "@/hooks/useApiQuery";
import { ROUTES } from "@/lib/constants";
import { getMyApplication } from "@/services/seller-applications";
import ApplicationForm from "./ApplicationForm";

export default function BecomeSellerPanel() {
  const router = useRouter();
  const q = useApiQuery("my-application", getMyApplication);
  const d = q.data;

  useEffect(() => {
    if (d?.isApprovedSeller) {
      router.replace(ROUTES.dashboardSeller);
      router.refresh();
    }
  }, [d?.isApprovedSeller, router]);

  if (q.loading && !d)
    return <Skeleton className="h-96 w-full max-w-2xl rounded-xl" />;
  if (!d) return <ErrorState message={q.error} onRetry={q.refetch} />;
  if (d.isApprovedSeller)
    return (
      <p className="text-sm text-muted-foreground">
        {"You're"} approved. Redirecting to your seller dashboard…
      </p>
    );

  const app = d.application;
  const reason = app?.rejectionReason ?? app?.reason ?? app?.adminNote;

  return (
    <div className="max-w-2xl space-y-5">
      {d.status !== "none" && (
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="text-muted-foreground">Application status</span>
          <StatusBadge status={d.status} />
        </div>
      )}

      {d.status === "rejected" && (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          <CircleAlert className="mt-0.5 size-4 shrink-0" />
          <span>
            Your last application wasn&apos;t approved.
            {reason && (
              <>
                {" "}
                <strong>Reason:</strong> {reason}
              </>
            )}{" "}
            You can fix the details and apply again.
          </span>
        </p>
      )}

      {d.status === "pending" && !d.canApply ? (
        <Card className="items-center gap-3 px-6 py-10 text-center">
          <span className="grid size-14 place-items-center rounded-full bg-accent text-primary">
            <Clock className="size-7" />
          </span>
          <h2 className="font-heading text-xl font-semibold">
            Your application is under review
          </h2>
          <p className="max-w-sm text-sm text-muted-foreground">
            An admin is checking your documents. {"You'll"} get a notification as
            soon as {"there's"} a decision. Meanwhile you can keep buying.
          </p>
        </Card>
      ) : d.canApply ? (
        <Card className="p-6 sm:p-8">
          <ApplicationForm onSubmitted={q.refetch} />
        </Card>
      ) : null}
    </div>
  );
}
