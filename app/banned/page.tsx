import Link from "next/link";
import { House, Mail } from "lucide-react";
import BannedArt from "@/components/illustrations/BannedArt";
import SignOutOnMount from "@/components/Shared/SignOutOnMount";
import StatusScreen from "@/components/Shared/StatusScreen";
import { Button } from "@/components/ui/button";
import { ctaClass, outlineCtaClass } from "@/lib/button-styles";
import { ROUTES } from "@/lib/constants";

export const metadata = { title: "Account banned" };

export default function BannedPage() {
  return (
    <>
      <SignOutOnMount />
      <StatusScreen
        art={<BannedArt />}
        eyebrow="Account suspended"
        title="Your account has been banned"
        description="An admin has restricted this account, so you can't log in or place orders. If you believe this is a mistake, contact our support team."
      >
        <Button asChild size="lg" className={ctaClass}>
          <Link href={ROUTES.contact}>
            <Mail /> Contact support
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline" className={outlineCtaClass}>
          <Link href={ROUTES.home}>
            <House /> Back to home
          </Link>
        </Button>
      </StatusScreen>
    </>
  );
}
