import Link from "next/link";
import { redirect } from "next/navigation";
import SellerReviewArt from "@/components/illustrations/SellerReviewArt";
import StatusScreen from "@/components/Shared/StatusScreen";
import { Button } from "@/components/ui/button";
import { ctaClass, outlineCtaClass } from "@/lib/button-styles";
import { ROUTES } from "@/lib/constants";
import { getDashboardPath } from "@/lib/navigation";
import { serverApi } from "@/lib/server-api";
import { getCurrentUser } from "@/lib/server-user";

export const metadata = { title: "Seller application" };

type MyApplication = {
  status: "none" | "pending" | "approved" | "rejected";
  canApply: boolean;
  // reason field name isn't in the guide: verify against the real response
  application?: {
    rejectionReason?: string;
    reason?: string;
    adminNote?: string;
  } | null;
};

export default async function SellerStatusPage() {
  const user = await getCurrentUser();
  if (!user) redirect(`${ROUTES.login}?redirect=${ROUTES.sellerStatus}`);

  // Only seller accounts belong here
  if (user.role !== "seller") redirect(getDashboardPath(user.role));
  if (user.sellerStatus === "approved") redirect(ROUTES.dashboardSeller);

  const info = await serverApi<MyApplication>("/seller-applications/my");
  const rejected =
    user.sellerStatus === "rejected" || info?.status === "rejected";
  const needsDocuments = info ? info.canApply : true;
  const reason =
    info?.application?.rejectionReason ??
    info?.application?.reason ??
    info?.application?.adminNote;

  const title = rejected
    ? "Your seller application wasn't approved"
    : needsDocuments
      ? "One more step before you can sell"
      : "Your application is under review";

  const description = rejected ? (
    <>
      <p>
        You can still buy on Sell Away Goods. Update your details and apply
        again.
      </p>
      {reason && (
        <p className="mt-4 rounded-xl border bg-card px-4 py-3 text-left text-sm text-card-foreground">
          <span className="font-semibold">Reason from our team: </span>
          {reason}
        </p>
      )}
    </>
  ) : needsDocuments ? (
    "Submit your business details and an ID document so an admin can approve your seller account. You can keep buying in the meantime."
  ) : (
    "An admin is reviewing your documents. We'll notify you as soon as there's a decision. You can keep buying in the meantime."
  );

  return (
    <StatusScreen
      art={<SellerReviewArt variant={rejected ? "rejected" : "pending"} />}
      eyebrow={rejected ? "Application rejected" : "Seller account pending"}
      title={title}
      description={description}
    >
      {(rejected || needsDocuments) && (info?.canApply ?? true) && (
        <Button asChild size="lg" className={ctaClass}>
          <Link href={ROUTES.becomeSellerForm}>
            {rejected ? "Apply again" : "Submit documents"}
          </Link>
        </Button>
      )}
      <Button asChild size="lg" variant="outline" className={outlineCtaClass}>
        <Link href={ROUTES.browse}>Explore listings</Link>
      </Button>
    </StatusScreen>
  );
}
