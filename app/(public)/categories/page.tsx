import type { Metadata } from "next";
import CategoriesArt from "@/components/illustrations/CategoriesArt";
import CategoryCard from "@/components/Categories/CategoryCard";
import CategorySearch from "@/components/Categories/CategorySearch";
import EmptyState from "@/components/Shared/EmptyState";
import ErrorState from "@/components/Shared/ErrorState";
import PageContainer from "@/components/Shared/PageContainer";
import PageHeader from "@/components/Shared/PageHeader";
import { getCategories } from "@/services/categories";
import type { Category } from "@/types/category";

export const metadata: Metadata = { title: "Categories" };

export default async function CategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}) {
  const { search } = await searchParams;
  let categories: Category[] = [];
  let failed = false;

  try {
    categories = await getCategories(search?.trim() || undefined);
  } catch {
    failed = true;
  }

  return (
    <PageContainer className="space-y-8">
      <PageHeader
        variant="band"
        title="Shop by category"
        description="From phones and laptops to furniture and books. Pick a category and start exploring."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Categories" }]}
        art={<CategoriesArt />}
        actions={<CategorySearch />}
      />

      {failed ? (
        <ErrorState title="Couldn't load categories" />
      ) : categories.length === 0 ? (
        <EmptyState
          art="search"
          title="No categories found"
          description={
            search
              ? "Try a different search word."
              : "Categories will appear here soon."
          }
          action={
            search ? { label: "Clear search", href: "/categories" } : undefined
          }
        />
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {categories.map((c) => (
            <CategoryCard key={c._id} category={c} />
          ))}
        </div>
      )}
    </PageContainer>
  );
}
