import type { Metadata } from "next";
import BrowseArt from "@/components/illustrations/BrowseArt";
import BrowseView from "@/components/Listings/BrowseView";
import PageContainer from "@/components/Shared/PageContainer";
import PageHeader from "@/components/Shared/PageHeader";
import { parseListingFilters } from "@/lib/listing-options";

export const metadata: Metadata = { title: "Browse listings" };

export default async function BrowsePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const filters = parseListingFilters(await searchParams);

  return (
    <PageContainer className="space-y-8">
      <PageHeader
        variant="band"
        title="Browse listings"
        description="Verified sellers, moderated listings. Find pre-owned goods near you."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Browse" }]}
        art={<BrowseArt />}
      />
      <BrowseView filters={filters} basePath="/browse" />
    </PageContainer>
  );
}
