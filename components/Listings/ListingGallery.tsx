"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, ImageOff, Maximize2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export default function ListingGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [viewportRef, api] = useEmblaCarousel({ loop: false });
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const count = images.length;

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setIndex(api.selectedScrollSnap());
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  const step = useCallback(
    (dir: 1 | -1) =>
      setLightbox((i) => (i === null ? i : (i + dir + count) % count)),
    [count],
  );

  const closeLightbox = (open: boolean) => {
    if (open) return;
    if (lightbox !== null) api?.scrollTo(lightbox);
    setLightbox(null);
  };

  if (count === 0) {
    return (
      <div className="grid aspect-4/3 place-items-center rounded-xl bg-muted text-muted-foreground">
        <ImageOff className="size-10" />
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden rounded-xl bg-muted ring-1 ring-foreground/10">
        <div ref={viewportRef} className="overflow-hidden">
          <div className="flex">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setLightbox(i)}
                aria-label={`Open image ${i + 1} of ${count} in full screen`}
                className="relative aspect-4/3 min-w-0 flex-[0_0_100%] cursor-zoom-in"
              >
                <Image
                  src={src}
                  alt={`${title} (${i + 1})`}
                  fill
                  priority={i === 0}
                  sizes="(min-width:1024px) 60vw, 100vw"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => api?.scrollPrev()}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-card/90 shadow ring-1 ring-border hover:bg-card"
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              onClick={() => api?.scrollNext()}
              aria-label="Next image"
              className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-card/90 shadow ring-1 ring-border hover:bg-card"
            >
              <ChevronRight />
            </button>
          </>
        )}

        <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-card/90 px-3 py-1 text-xs font-medium ring-1 ring-border">
          <Maximize2 className="size-3.5" /> {index + 1} / {count}
        </span>
      </div>

      {count > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => api?.scrollTo(i)}
              aria-label={`Show image ${i + 1}`}
              aria-current={i === index}
              className={cn(
                "relative size-16 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 sm:size-20",
                i === index
                  ? "border-primary"
                  : "border-transparent opacity-70 hover:opacity-100",
              )}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      <Dialog open={lightbox !== null} onOpenChange={closeLightbox}>
        <DialogContent
          className="max-w-[calc(100%-1rem)] gap-0 p-2 sm:max-w-4xl"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
        >
          <DialogHeader className="sr-only">
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>
              Image gallery. Use the arrow keys to switch images.
            </DialogDescription>
          </DialogHeader>
          {lightbox !== null && (
            <div className="relative h-[70vh] w-full overflow-hidden rounded-lg bg-muted">
              <Image
                src={images[lightbox]}
                alt={`${title} (${lightbox + 1})`}
                fill
                sizes="100vw"
                className="object-contain"
              />
              {count > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-card/90 shadow ring-1 ring-border"
                  >
                    <ChevronLeft />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-card/90 shadow ring-1 ring-border"
                  >
                    <ChevronRight />
                  </button>
                  <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-card/90 px-3 py-1 text-xs font-medium ring-1 ring-border">
                    {lightbox + 1} / {count}
                  </span>
                </>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
