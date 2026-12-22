"use client";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

type Props = {
  title: string;
  description?: string;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
};

/** Render it only while something is selected; closing calls onClose */
export default function EntityDrawer({
  title,
  description,
  onClose,
  children,
  footer,
}: Props) {
  return (
    <Sheet open onOpenChange={(o) => !o && onClose()}>
      <SheetContent side="right" className="w-full gap-0 p-0 sm:max-w-lg">
        <SheetHeader className="border-b p-5 pr-12">
          <SheetTitle className="text-lg">{title}</SheetTitle>
          <SheetDescription className={description ? undefined : "sr-only"}>
            {description ?? "Details"}
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 space-y-5 overflow-y-auto p-5">{children}</div>
        {footer && (
          <div className="flex flex-wrap gap-2 border-t p-4">{footer}</div>
        )}
      </SheetContent>
    </Sheet>
  );
}
