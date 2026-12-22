import { Reveal } from "@/components/Motion/Reveal";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  center?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  center,
}: Props) {
  return (
    <Reveal
      className={cn(
        "mb-10 flex flex-col gap-4",
        center
          ? "items-center text-center"
          : "sm:flex-row sm:items-end sm:justify-between",
      )}
    >
      <div className={cn("max-w-2xl space-y-2", center && "mx-auto")}>
        {eyebrow && (
          <p className="text-sm font-semibold text-primary">{eyebrow}</p>
        )}
        <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="text-pretty text-muted-foreground">{description}</p>
        )}
      </div>
      {action}
    </Reveal>
  );
}
