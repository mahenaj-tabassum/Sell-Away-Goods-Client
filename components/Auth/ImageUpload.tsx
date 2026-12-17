"use client";

import { useEffect, useMemo } from "react";
import { ImagePlus } from "lucide-react";

type ImageUploadProps = {
  id: string;
  file?: File;
  onChange: (file?: File) => void;
  inputRef?: React.Ref<HTMLInputElement>;
};

export default function ImageUpload({
  id,
  file,
  onChange,
  inputRef,
}: ImageUploadProps) {
  const preview = useMemo(
    () => (file ? URL.createObjectURL(file) : null),
    [file],
  );

  // free the memory used by the old preview
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-center gap-4 rounded-xl border-[1.5px] border-dashed border-input bg-card p-3 transition-colors focus-within:border-primary hover:border-primary"
    >
      <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-full bg-accent text-primary">
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt="Preview" className="size-full object-cover" />
        ) : (
          <ImagePlus className="size-6" />
        )}
      </span>

      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold">
          {file ? file.name : "Choose a photo"}
        </span>
        <span className="block text-xs text-muted-foreground">
          JPG, PNG or WebP, up to 2 MB
        </span>
      </span>

      <input
        ref={inputRef}
        id={id}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        onChange={(e) => onChange(e.target.files?.[0])}
      />
    </label>
  );
}
