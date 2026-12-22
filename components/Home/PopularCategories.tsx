import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CategoryCard from "@/components/Categories/CategoryCard";
import { RevealGroup, RevealItem } from "@/components/Motion/Reveal";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { outlineCtaClass } from "@/lib/button-styles";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { getCategories } from "@/services/categories";
import type { Category } from "@/types/category";
import Section from "./Section";
import SectionHeading from "./SectionHeading";

export function CategoriesFallback() {
  return (
    <Section>
      <Skeleton className="mb-10 h-10 w-72" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} className="h-48 rounded-xl" />
        ))}
      </div>
    </Section>
  );
}

export default async function PopularCategories() {
  let categories: Category[] = [];
  try {
    categories = await getCategories();
  } catch {
    return null;
  }
  const popular = [...categories]
    .sort((a, b) => (b.listingsCount ?? 0) - (a.listingsCount ?? 0))
    .slice(0, 6);
  if (popular.length === 0) return null;

  return (
    <Section>
      <SectionHeading
        eyebrow="Shop by category"
        title="Popular categories"
        action={
          <Button
            asChild
            variant="outline"
            className={cn(outlineCtaClass, "h-10 px-5 text-sm")}
          >
            <Link href={ROUTES.categories}>
              All categories <ArrowRight />
            </Link>
          </Button>
        }
      />
      <RevealGroup className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {popular.map((c) => (
          <RevealItem key={c._id} className="h-full">
            <CategoryCard category={c} />
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
