"use client";

import { FileText, Upload } from "lucide-react";

type Props = {
  id: string;
  file?: File;
  onChange: (file?: File) => void;
  inputRef?: React.Ref<HTMLInputElement>;
};

export default function DocumentUpload({
  id,
  file,
  onChange,
  inputRef,
}: Props) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-center gap-4 rounded-xl border-[1.5px] border-dashed border-input bg-card p-4 transition-colors focus-within:border-primary hover:border-primary"
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-accent text-primary">
        {file ? <FileText className="size-6" /> : <Upload className="size-6" />}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold">
          {file ? file.name : "Upload NID or business document"}
        </span>
        <span className="block text-xs text-muted-foreground">
          {file
            ? `${(file.size / 1024 / 1024).toFixed(2)} MB · click to replace`
            : "JPG, PNG, WebP or PDF, up to 4 MB"}
        </span>
      </span>
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept="image/jpeg,image/png,image/webp,application/pdf"
        className="sr-only"
        onChange={(e) => onChange(e.target.files?.[0])}
      />
    </label>
  );
}
