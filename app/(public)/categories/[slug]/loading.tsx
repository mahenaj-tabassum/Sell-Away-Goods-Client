import PageContainer from "@/components/Shared/PageContainer";
import { ListingGridSkeleton } from "@/components/Shared/Skeletons";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <PageContainer className="space-y-8">
      <Skeleton className="h-40 w-full rounded-2xl" />
      <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
        <Skeleton className="hidden h-96 rounded-xl lg:block" />
        <div className="space-y-5">
          <Skeleton className="h-12 w-full rounded-full" />
          <ListingGridSkeleton />
        </div>
      </div>
    </PageContainer>
  );
}
