import { cn } from "@/lib/utils";

export default function PageContainer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-7xl px-5 pb-16 pt-10 sm:px-8 lg:px-10",
        className,
      )}
    >
      {children}
    </div>
  );
}
