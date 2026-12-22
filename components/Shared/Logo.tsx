import Link from "next/link";
import { Tag } from "lucide-react";
import { cn } from "@/lib/utils";
import { ROUTES, SITE } from "@/lib/constants";

type LogoProps = {
  className?: string;
  textClassName?: string;
  showText?: boolean;
  onClick?: () => void;
};

const Logo = ({ className, textClassName, showText = true, onClick }: LogoProps) => {
  return (
    <Link
      href={ROUTES.home}
      onClick={onClick}
      aria-label={`${SITE.name} home`}
      className={cn("inline-flex items-center gap-2.5", className)}
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-primary text-primary-foreground">
        <Tag className="size-5" strokeWidth={2.2} />
      </span>
      {showText && (
        <span
          className={cn(
            "font-heading text-[22px] font-bold tracking-tight text-foreground",
            textClassName,
          )}
        >
          {SITE.name}
        </span>
      )}
    </Link>
  );
};

export default Logo;