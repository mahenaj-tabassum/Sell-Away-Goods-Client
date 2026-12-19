import Link from "next/link";
import { Clock, XCircle } from "lucide-react";
import MarketArt from "@/components/Shared/MarketArt";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ROUTES } from "@/lib/constants";

export default function SellerStatus({
  status,
}: {
  status: "pending" | "rejected" | null;
}) {
  const rejected = status === "rejected";
  const Icon = rejected ? XCircle : Clock;

  return (
    <Card className="relative isolate mx-auto mt-6 max-w-xl items-center gap-3 overflow-hidden px-6 py-12 text-center">
      <MarketArt
        pieces={[
          { name: "box", className: "-bottom-3 -left-4 w-28 opacity-60" },
          { name: "tag", className: "-bottom-1 -right-3 w-24 opacity-60" },
        ]}
      />
      <span
        className={
          rejected
            ? "relative grid size-14 place-items-center rounded-full bg-destructive/10 text-destructive"
            : "relative grid size-14 place-items-center rounded-full bg-accent text-primary"
        }
      >
        <Icon className="size-7" />
      </span>

      <h1 className="relative font-heading text-2xl font-bold tracking-tight">
        {rejected
          ? "Your seller application was not approved"
          : "Your seller account is under review"}
      </h1>
      <p className="relative max-w-md text-pretty text-muted-foreground">
        {rejected
          ? "You can still buy on Sell Away Goods. Check the reason from our team and submit your documents again."
          : "An admin is reviewing your account. Submit your business details and ID document so we can approve you faster. You can keep buying in the meantime."}
      </p>

      <div className="relative mt-3 flex flex-wrap justify-center gap-3">
        <Button
          asChild
          className="h-11 rounded-xl bg-sun px-6 font-semibold text-sun-foreground transition-transform hover:-translate-y-0.5 hover:bg-sun/90"
        >
          <Link href={ROUTES.becomeSellerForm}>
            {rejected ? "Apply again" : "Submit documents"}
          </Link>
        </Button>
        <Button
          asChild
          variant="outline"
          className="h-11 rounded-xl border-primary bg-transparent px-6 font-semibold text-primary transition-transform hover:-translate-y-0.5 hover:bg-primary/10 hover:text-primary"
        >
          <Link href={ROUTES.browse}>Explore listings</Link>
        </Button>
      </div>
    </Card>
  );
}
