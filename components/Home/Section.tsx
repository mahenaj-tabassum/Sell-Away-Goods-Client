import { cn } from "@/lib/utils";

/** tone="soft" uses the pale green band, so sections alternate */
export default function Section({
  children,
  tone = "plain",
  id,
  className,
}: {
  children: React.ReactNode;
  tone?: "plain" | "soft";
  id?: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn("py-16 sm:py-20", tone === "soft" && "bg-hero", className)}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">{children}</div>
    </section>
  );
}
