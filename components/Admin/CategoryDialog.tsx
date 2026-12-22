"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ImagePlus, LoaderCircle, X } from "lucide-react";
import { toast } from "react-toastify";
import { z } from "zod";
import { Field, SubmitButton, inputClass } from "@/components/Auth/FormFields";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { ApiError, uploadFile } from "@/lib/api";
import { createCategory, updateCategory } from "@/services/admin";
import type { Category } from "@/types/category";

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter a category name")
    .max(50, "Name is too long (max 50)"),
  description: z.string().trim().max(500, "Keep it under 500 characters"),
  isActive: z.boolean(),
});
type Values = z.infer<typeof schema>;

type Props = { category?: Category; onClose: () => void; onSaved: () => void };

/** Mount it only while open (key it by category id) so the form resets */
export default function CategoryDialog({ category, onClose, onSaved }: Props) {
  const editing = !!category;
  const fileRef = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState<string | null>(category?.image ?? null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: category?.name ?? "",
      description: category?.description ?? "",
      isActive: category?.isActive ?? true,
    },
  });

  const pick = async (file?: File) => {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type))
      return toast.error("Only JPG, PNG or WebP images are allowed.");
    if (file.size > 4 * 1024 * 1024)
      return toast.error("Image must be under 4 MB.");
    setUploading(true);
    try {
      const { image: img } = await uploadFile("/uploads/listing-image", file); // admins may use this endpoint
      if (img) setImage(img.url);
    } catch (e) {
      toast.error(e instanceof ApiError ? e.message : "Image upload failed.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const onSubmit = async (v: Values) => {
    setSaving(true);
    const body = {
      name: v.name,
      description: v.description || undefined,
      image: image ?? undefined,
      isActive: v.isActive,
    };
    try {
      if (editing) await updateCategory(category._id, body);
      else await createCategory(body);
      toast.success(editing ? "Category updated" : "Category created");
      onSaved();
      onClose();
    } catch (e) {
      if (e instanceof ApiError) {
        e.errors?.forEach(
          ({ field, message }) =>
            field === "name" && setError("name", { message }),
        );
        toast.error(e.message);
      } else toast.error("Could not save the category.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open onOpenChange={(o) => !o && !saving && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {editing ? "Edit category" : "New category"}
          </DialogTitle>
          <DialogDescription>
            {editing
              ? "Renaming a category also changes its URL slug."
              : "Categories group listings on the marketplace."}
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-4"
        >
          <Field label="Name" id="cat-name" error={errors.name?.message}>
            <Input
              id="cat-name"
              maxLength={50}
              className={inputClass}
              aria-invalid={!!errors.name}
              {...register("name")}
            />
          </Field>
          <Field
            label="Description (optional)"
            id="cat-desc"
            error={errors.description?.message}
          >
            <Textarea
              id="cat-desc"
              rows={3}
              className="rounded-xl bg-card px-4 py-3"
              {...register("description")}
            />
          </Field>

          <div className="space-y-2">
            <Label>Image</Label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={uploading}
                aria-label="Choose category image"
                className="relative grid size-20 cursor-pointer place-items-center overflow-hidden rounded-xl border-[1.5px] border-dashed border-input bg-card text-muted-foreground hover:border-primary hover:text-primary"
              >
                {uploading ? (
                  <LoaderCircle className="animate-spin" />
                ) : image ? (
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                ) : (
                  <ImagePlus />
                )}
              </button>
              {image && (
                <button
                  type="button"
                  onClick={() => setImage(null)}
                  className="flex cursor-pointer items-center gap-1 text-sm font-medium text-destructive hover:underline"
                >
                  <X className="size-4" /> Remove
                </button>
              )}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={(e) => pick(e.target.files?.[0])}
            />
          </div>

          <Controller
            control={control}
            name="isActive"
            render={({ field }) => (
              <div className="flex items-center justify-between rounded-xl border px-4 py-3">
                <div>
                  <Label htmlFor="cat-active">Active</Label>
                  <p className="text-xs text-muted-foreground">
                    Inactive categories are hidden from buyers.
                  </p>
                </div>
                <Switch
                  id="cat-active"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </div>
            )}
          />

          <SubmitButton
            loading={saving || uploading}
            loadingText={uploading ? "Uploading…" : "Saving…"}
          >
            {editing ? "Save changes" : "Create category"}
          </SubmitButton>
        </form>
      </DialogContent>
    </Dialog>
  );
}
