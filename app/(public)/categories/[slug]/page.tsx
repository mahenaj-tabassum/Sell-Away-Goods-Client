import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BrowseArt from "@/components/illustrations/BrowseArt";
import BrowseView from "@/components/Listings/BrowseView";
import PageContainer from "@/components/Shared/PageContainer";
import PageHeader from "@/components/Shared/PageHeader";
import { ApiError } from "@/lib/api-shared";
import { parseListingFilters } from "@/lib/listing-options";
import { getCategory } from "@/services/categories";

const loadCategory = cache(async (slug: string) => {
  try {
    return await getCategory(slug);
  } catch (e) {
    if (e instanceof ApiError && (e.status === 404 || e.status === 400))
      return null;
    throw e;
  }
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const category = await loadCategory((await params).slug);
  return { title: category ? `${category.name} listings` : "Category" };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const category = await loadCategory(slug);
  if (!category) notFound();

  const filters = parseListingFilters(await searchParams);

  return (
    <PageContainer className="space-y-8">
      <PageHeader
        variant="band"
        title={category.name}
        description={
          category.description ||
          `Pre-owned ${category.name.toLowerCase()} from verified sellers.`
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Categories", href: "/categories" },
          { label: category.name },
        ]}
        art={<BrowseArt />}
      />
      <BrowseView
        filters={filters}
        categorySlug={slug}
        basePath={`/categories/${slug}`}
      />
    </PageContainer>
  );
}
