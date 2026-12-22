import DotGrid from "@/components/illustrations/DotGrid";
import { cn } from "@/lib/utils";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";

type Props = {
  title: string;
  description?: string;
  breadcrumbs?: Crumb[];
  actions?: React.ReactNode;
  /** Page-specific illustration, shown on md+ in the band variant */
  art?: React.ReactNode;
  variant?: "plain" | "band";
  className?: string;
};

export default function PageHeader({
  title,
  description,
  breadcrumbs,
  actions,
  art,
  variant = "plain",
  className,
}: Props) {
  const band = variant === "band";

  return (
    <header
      className={cn(
        "relative isolate",
        band &&
          "overflow-hidden rounded-2xl bg-hero px-6 py-8 sm:px-10 sm:py-10",
        className,
      )}
    >
      {band && <DotGrid className="inset-0 -z-10 size-full" />}

      <div className="flex items-center justify-between gap-6">
        <div className="min-w-0 space-y-3">
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
          <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h1>
          {description && (
            <p className="max-w-xl text-pretty text-muted-foreground">
              {description}
            </p>
          )}
          {actions && (
            <div className="flex flex-wrap gap-3 pt-1">{actions}</div>
          )}
        </div>
        {band && art && (
          <div className="hidden w-60 shrink-0 md:block lg:w-72">{art}</div>
        )}
      </div>
    </header>
  );
}
