"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import StarRating from "@/components/Reviews/StarRating";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getInitials } from "@/lib/utils";
import type { Testimonial } from "@/types/review";

export default function TestimonialsCarousel({
  items,
}: {
  items: Testimonial[];
}) {
  const [ref, api] = useEmblaCarousel({ align: "start" });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const sync = useCallback(() => {
    if (!api) return;
    setCanPrev(api.canScrollPrev());
    setCanNext(api.canScrollNext());
  }, [api]);

  useEffect(() => {
    if (!api) return;
    sync();
    api.on("select", sync).on("reInit", sync);
    return () => {
      api.off("select", sync).off("reInit", sync);
    };
  }, [api, sync]);

  return (
    <div className="space-y-6">
      <div ref={ref} className="overflow-hidden">
        <div className="-ml-4 flex">
          {items.map((t) => (
            <div
              key={t.id}
              className="flex min-w-0 flex-[0_0_100%] pl-4 md:flex-[0_0_50%] lg:flex-[0_0_33.3333%]"
            >
              <Card className="h-full w-full gap-4 p-6">
                <Quote className="size-7 text-primary/30" aria-hidden="true" />
                <StarRating value={t.rating} size="md" />
                <p className="line-clamp-5 flex-1 text-pretty text-sm leading-relaxed">
                  {t.comment}
                </p>
                <div className="flex items-center gap-3 border-t pt-4">
                  <Avatar>
                    <AvatarImage src={t.image ?? undefined} alt="" />
                    <AvatarFallback className="bg-accent font-semibold text-primary">
                      {getInitials(t.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{t.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      Bought from {t.seller}
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-2">
        <Button
          variant="outline"
          size="icon"
          aria-label="Previous reviews"
          disabled={!canPrev}
          onClick={() => api?.scrollPrev()}
          className="cursor-pointer rounded-full"
        >
          <ChevronLeft />
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label="Next reviews"
          disabled={!canNext}
          onClick={() => api?.scrollNext()}
          className="cursor-pointer rounded-full"
        >
          <ChevronRight />
        </Button>
      </div>
    </div>
  );
}
