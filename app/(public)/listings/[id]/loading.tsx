import PageContainer from "@/components/Shared/PageContainer";
import { DetailsSkeleton } from "@/components/Shared/Skeletons";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <PageContainer className="space-y-6">
      <Skeleton className="h-4 w-72" />
      <DetailsSkeleton />
    </PageContainer>
  );
}
