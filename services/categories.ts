import { toQuery } from "@/lib/api-shared";
import { publicApiFull } from "@/lib/public-api";
import type { Category } from "@/types/category";

export async function getCategories(search?: string) {
  const res = await publicApiFull<{ categories: Category[] }>(
    `/categories${toQuery({ search })}`,
  );
  return res.data.categories;
}

export async function getCategory(idOrSlug: string) {
  const res = await publicApiFull<{ category: Category } | Category>(
    `/categories/${encodeURIComponent(idOrSlug)}`,
  );
  const d = res.data as { category?: Category } & Category;
  return d.category ?? d;
}
