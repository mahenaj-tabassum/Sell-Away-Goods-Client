import Link from "next/link";
import { House, LayoutDashboard } from "lucide-react";
import AccessDeniedArt from "@/components/illustrations/AccessDeniedArt";
import StatusScreen from "@/components/Shared/StatusScreen";
import { Button } from "@/components/ui/button";
import { ctaClass, outlineCtaClass } from "@/lib/button-styles";
import { ROUTES } from "@/lib/constants";

export const metadata = { title: "Access denied" };

export default function UnauthorizedPage() {
  return (
    <StatusScreen
      art={<AccessDeniedArt />}
      eyebrow="Error 403"
      title="You don't have access to this page"
      description="Your account doesn't have permission to view this page. If you think this is a mistake, head back to your dashboard."
    >
      <Button asChild size="lg" className={ctaClass}>
        <Link href={ROUTES.home}>
          <House /> Back to home
        </Link>
      </Button>
      <Button asChild size="lg" variant="outline" className={outlineCtaClass}>
        <Link href={ROUTES.dashboard}>
          <LayoutDashboard /> My dashboard
        </Link>
      </Button>
    </StatusScreen>
  );
}
