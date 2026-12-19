import ComingSoonArt from "@/components/illustrations/ComingSoonArt";
import DotGrid from "@/components/illustrations/DotGrid";

export default function PagePlaceholder({
  title,
  description = "This page is being built. Please check back soon.",
}: {
  title: string;
  description?: string;
}) {
  return (
    <section className="relative isolate mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <DotGrid className="inset-0 -z-10 size-full" />
      <div className="w-40 sm:w-48">
        <ComingSoonArt />
      </div>
      <p className="mt-5 text-sm font-semibold text-primary">In progress</p>
      <h1 className="mt-1 text-balance text-2xl font-bold tracking-tight sm:text-3xl">
        {title}
      </h1>
      <p className="mt-2 max-w-sm text-pretty text-muted-foreground">
        {description}
      </p>
    </section>
  );
}
