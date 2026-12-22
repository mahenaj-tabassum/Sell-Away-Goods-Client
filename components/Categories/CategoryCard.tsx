import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Package } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { Category } from "@/types/category";

export default function CategoryCard({ category }: { category: Category }) {
  const count = category.listingsCount ?? 0;

  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group/cat block h-full"
    >
      <Card className="h-full gap-0 py-0 transition-all group-hover/cat:-translate-y-0.5 group-hover/cat:shadow-md">
        <div className="relative aspect-4/3 overflow-hidden bg-accent">
          {category.image ? (
            <Image
              src={category.image}
              alt=""
              fill
              sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover/cat:scale-105"
            />
          ) : (
            <span className="grid size-full place-items-center text-primary/60">
              <Package className="size-10" />
            </span>
          )}
        </div>
        <div className="flex flex-1 items-center justify-between gap-3 p-4">
          <div className="min-w-0">
            <h3 className="truncate font-heading text-base font-semibold">
              {category.name}
            </h3>
            <p className="text-xs text-muted-foreground">
              {count} listing{count === 1 ? "" : "s"}
            </p>
          </div>
          <ArrowRight className="size-4 shrink-0 text-primary transition-transform group-hover/cat:translate-x-1" />
        </div>
      </Card>
    </Link>
  );
}
