"use client";

import { useEffect, useRef, useState } from "react";
import { ImagePlus, RefreshCw, Star, X } from "lucide-react";
import { toast } from "react-toastify";
import { compressImage } from "@/lib/image-compress";
import { uploadImageWithProgress } from "@/lib/upload";
import { cn } from "@/lib/utils";

type Item = {
  id: string;
  preview: string;
  url?: string;
  progress: number;
  status: "uploading" | "done" | "error";
  error?: string;
};
export type UploaderState = { urls: string[]; busy: boolean };

type Props = {
  initial?: string[];
  max?: number;
  disabled?: boolean;
  error?: string;
  onChange: (s: UploaderState) => void;
};
const ACCEPT = ["image/jpeg", "image/png", "image/webp"];

export default function ImageUploader({
  initial = [],
  max = 8,
  disabled,
  error,
  onChange,
}: Props) {
  const [items, setItems] = useState<Item[]>(() =>
    initial.map((url) => ({
      id: url,
      preview: url,
      url,
      progress: 100,
      status: "done",
    })),
  );
  const files = useRef(new Map<string, File>());
  const previews = useRef(new Set<string>());
  const chain = useRef<Promise<void>>(Promise.resolve()); // upload one at a time (gentle on rate limits)
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    onChange({
      urls: items.flatMap((i) => (i.status === "done" && i.url ? [i.url] : [])),
      busy: items.some((i) => i.status === "uploading"),
    });
  }, [items, onChange]);

  useEffect(() => {
    const set = previews.current;
    return () => set.forEach((u) => URL.revokeObjectURL(u));
  }, []);

  const patch = (id: string, p: Partial<Item>) =>
    setItems((l) => l.map((i) => (i.id === id ? { ...i, ...p } : i)));

  const process = (id: string) => {
    chain.current = chain.current.then(async () => {
      const file = files.current.get(id);
      if (!file) return; // removed while waiting
      patch(id, { status: "uploading", progress: 0, error: undefined });
      try {
        const small = await compressImage(file);
        const img = await uploadImageWithProgress(small, (p) =>
          patch(id, { progress: p }),
        );
        files.current.delete(id);
        patch(id, { status: "done", url: img.url, progress: 100 });
      } catch (e) {
        patch(id, {
          status: "error",
          error: e instanceof Error ? e.message : "Upload failed",
        });
      }
    });
  };

  const add = (list: FileList | null) => {
    if (!list) return;
    const picked = Array.from(list);
    const room = max - items.length;
    if (picked.length > room) toast.info(`You can add up to ${max} photos.`);

    const added: Item[] = [];
    for (const f of picked.slice(0, Math.max(0, room))) {
      if (!ACCEPT.includes(f.type)) {
        toast.error(`${f.name}: only JPG, PNG or WebP`);
        continue;
      }
      const id = crypto.randomUUID();
      const preview = URL.createObjectURL(f);
      previews.current.add(preview);
      files.current.set(id, f);
      added.push({ id, preview, progress: 0, status: "uploading" });
    }
    if (input.current) input.current.value = "";
    if (!added.length) return;
    setItems((l) => [...l, ...added]);
    added.forEach((a) => process(a.id));
  };

  const remove = (id: string) => {
    files.current.delete(id);
    setItems((l) => l.filter((i) => i.id !== id));
  };
  const makeCover = (id: string) =>
    setItems((l) => [
      ...l.filter((i) => i.id === id),
      ...l.filter((i) => i.id !== id),
    ]);

  return (
    <div className="space-y-3">
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {items.map((it, i) => (
          <li
            key={it.id}
            className="group relative aspect-square overflow-hidden rounded-xl border bg-muted"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={it.preview}
              alt={`Photo ${i + 1}`}
              className="size-full object-cover"
            />

            {i === 0 && it.status === "done" && (
              <span className="absolute left-2 top-2 rounded-full bg-primary px-2 py-0.5 text-[11px] font-semibold text-primary-foreground">
                Cover
              </span>
            )}
            {it.status === "done" && i > 0 && !disabled && (
              <button
                type="button"
                onClick={() => makeCover(it.id)}
                className="absolute bottom-2 left-2 flex cursor-pointer items-center gap-1 rounded-full bg-card/90 px-2 py-1 text-[11px] font-medium opacity-100 ring-1 ring-border sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
              >
                <Star className="size-3" /> Make cover
              </button>
            )}

            {it.status === "uploading" && (
              <div
                role="progressbar"
                aria-valuenow={it.progress}
                aria-valuemin={0}
                aria-valuemax={100}
                className="absolute inset-0 grid place-items-center bg-background/70 backdrop-blur-[1px]"
              >
                <div className="w-3/4 space-y-1.5 text-center">
                  <p className="text-xs font-semibold">
                    {it.progress < 100
                      ? `Uploading ${it.progress}%`
                      : "Processing…"}
                  </p>
                  <div className="h-1.5 overflow-hidden rounded-full bg-border">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${it.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            )}
            {it.status === "error" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-destructive/85 p-2 text-center text-white">
                <p className="line-clamp-3 text-xs font-medium">{it.error}</p>
                <button
                  type="button"
                  onClick={() => process(it.id)}
                  className="flex cursor-pointer items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-destructive"
                >
                  <RefreshCw className="size-3" /> Retry
                </button>
              </div>
            )}

            {!disabled && (
              <button
                type="button"
                onClick={() => remove(it.id)}
                aria-label={`Remove photo ${i + 1}`}
                className="absolute right-2 top-2 grid size-7 cursor-pointer place-items-center rounded-full bg-card/90 ring-1 ring-border hover:bg-card"
              >
                <X className="size-4" />
              </button>
            )}
          </li>
        ))}

        {items.length < max && !disabled && (
          <li>
            <button
              type="button"
              onClick={() => input.current?.click()}
              className={cn(
                "flex aspect-square w-full cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border-[1.5px] border-dashed text-muted-foreground transition-colors hover:border-primary hover:text-primary",
                error ? "border-destructive" : "border-input",
              )}
            >
              <ImagePlus className="size-6" />
              <span className="text-xs font-semibold">Add photos</span>
            </button>
          </li>
        )}
      </ul>

      <input
        ref={input}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        aria-label="Choose listing photos"
        onChange={(e) => add(e.target.files)}
      />
      <div className="flex flex-wrap justify-between gap-2 text-xs text-muted-foreground">
        <span>
          {items.length}/{max} photos · JPG, PNG or WebP · compressed to under 4
          MB automatically · the first photo is the cover
        </span>
      </div>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
