import DotGrid from "@/components/illustrations/DotGrid";

import Logo from "@/components/Shared/Logo";

type StatusScreenProps = {
  art: React.ReactNode;
  eyebrow?: string;
  title: string;
  description: React.ReactNode;
  children?: React.ReactNode;
};

export default function StatusScreen({
  art,
  eyebrow,
  title,
  description,
  children,
}: StatusScreenProps) {
  return (
    <main className="relative isolate flex min-h-screen flex-col overflow-hidden bg-hero">
      <DotGrid className="inset-0 -z-10 size-full" />

      <header className="mx-auto w-full max-w-7xl px-4 py-5 lg:px-6">
        <Logo />
      </header>

      <section className="flex flex-1 items-center justify-center px-4 pb-20 text-center">
        <div className="mx-auto max-w-lg">
          <div className="mx-auto w-52 sm:w-60">{art}</div>

          {eyebrow && (
            <p className="mt-6 text-sm font-semibold text-primary">{eyebrow}</p>
          )}
          <h1 className="mt-2 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h1>
          <div className="mx-auto mt-3 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
            {description}
          </div>

          {children && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {children}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
