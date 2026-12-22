import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/lib/utils";

export default function PersonCell({
  name,
  sub,
  image,
}: {
  name?: string;
  sub?: string;
  image?: string | null;
}) {
  return (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarImage src={image ?? undefined} alt="" />
        <AvatarFallback className="bg-accent text-xs font-semibold text-primary">
          {getInitials(name)}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <p className="max-w-44 truncate font-medium">{name ?? "Unknown"}</p>
        {sub && (
          <p className="max-w-44 truncate text-xs text-muted-foreground">
            {sub}
          </p>
        )}
      </div>
    </div>
  );
}
