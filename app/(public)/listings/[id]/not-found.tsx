import Link from "next/link";
import EmptyState from "@/components/Shared/EmptyState";
import PageContainer from "@/components/Shared/PageContainer";
import { Button } from "@/components/ui/button";
import { outlineCtaClass } from "@/lib/button-styles";

export default function ListingNotFound() {
  return (
    <PageContainer>
      <EmptyState
        art="search"
        title="This listing isn't available"
        description="It may have been sold, removed or the link is incorrect."
        action={{ label: "Browse listings", href: "/browse" }}
      />
      <div className="mt-4 flex justify-center">
        <Button asChild variant="outline" className={outlineCtaClass}>
          <Link href="/categories">View categories</Link>
        </Button>
      </div>
    </PageContainer>
  );
}
