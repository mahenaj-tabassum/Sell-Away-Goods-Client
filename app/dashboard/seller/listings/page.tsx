import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PackagePlus } from "lucide-react";
import MyListingsTable from "@/components/Seller/MyListingsTable";
import PageHeader from "@/components/Shared/PageHeader";
import { TableSkeleton } from "@/components/Shared/Skeletons";
import { Button } from "@/components/ui/button";
import { ctaClass } from "@/lib/button-styles";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "My listings" };

export default function SellerListingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="My listings"
        description="Edit, track and manage everything you sell."
        actions={
          <Button asChild className={cn(ctaClass, "h-11")}>
            <Link href="/dashboard/seller/listings/create">
              <PackagePlus /> Create listing
            </Link>
          </Button>
        }
      />
      <Suspense fallback={<TableSkeleton cols={6} />}>
        <MyListingsTable />
      </Suspense>
    </div>
  );
}
