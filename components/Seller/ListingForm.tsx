"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, Info } from "lucide-react";
import { toast } from "react-toastify";
import { Field, SubmitButton, inputClass } from "@/components/Auth/FormFields";
import ConfirmDialog from "@/components/Shared/ConfirmDialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useApiQuery } from "@/hooks/useApiQuery";
import { ApiError } from "@/lib/api";
import { CONDITION_OPTIONS } from "@/lib/listing-options";
import { listingSchema, type ListingValues } from "@/lib/validations/listing";
import { getCategories } from "@/services/categories";
import { createListing, updateListing } from "@/services/seller-listings";
import type { Listing } from "@/types/listing";
import ImageUploader, { type UploaderState } from "./ImageUploader";

const LIST_HREF = "/dashboard/seller/listings";
const FIELDS = [
  "title",
  "description",
  "price",
  "categoryId",
  "condition",
  "location",
] as const;
const selectClass = "h-12 w-full rounded-xl bg-card px-4 text-base";

type Props = { mode: "create" } | { mode: "edit"; listing: Listing };

export default function ListingForm(props: Props) {
  const router = useRouter();
  const listing = props.mode === "edit" ? props.listing : undefined;
  const cats = useApiQuery("form-categories", () => getCategories());

  const [images, setImages] = useState<UploaderState>({
    urls: listing?.images ?? [],
    busy: false,
  });
  const [imageError, setImageError] = useState<string>();
  const [saving, setSaving] = useState(false);
  const [pending, setPending] = useState<ListingValues | null>(null);
  const [blockMsg, setBlockMsg] = useState<string | null>(null);

  const sold = listing?.status === "sold";
  const needsReview =
    props.mode === "edit" &&
    ["approved", "active", "rejected"].includes(listing?.status ?? "");
  const catId =
    typeof listing?.categoryId === "string"
      ? listing.categoryId
      : listing?.categoryId?._id;

  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ListingValues>({
    resolver: zodResolver(listingSchema),
    defaultValues: {
      title: listing?.title ?? "",
      description: listing?.description ?? "",
      price: listing ? String(listing.price) : "",
      categoryId: catId ?? "",
      condition: listing?.condition,
      location: listing?.location ?? "",
    },
  });

  /** returns true on success */
  const save = async (v: ListingValues) => {
    setSaving(true);
    setBlockMsg(null);
    const body = { ...v, price: Number(v.price), images: images.urls };
    try {
      if (props.mode === "edit") await updateListing(props.listing._id, body);
      else await createListing(body);
      toast.success(
        props.mode === "create"
          ? "Listing sent to admin for approval"
          : needsReview
            ? "Changes saved. Sent back to admin for approval"
            : "Changes saved",
      );
      router.push(LIST_HREF);
      router.refresh();
      return true;
    } catch (e) {
      if (e instanceof ApiError) {
        e.errors?.forEach(({ field, message }) => {
          if (field === "images") setImageError(message);
          else if ((FIELDS as readonly string[]).includes(field))
            setError(field as (typeof FIELDS)[number], { message });
        });
        if (e.code === "LISTING_SOLD" || e.code === "LISTING_HAS_ACTIVE_ORDER")
          setBlockMsg(e.message);
        toast.error(e.message);
      } else toast.error("Could not save the listing.");
      return false;
    } finally {
      setSaving(false);
    }
  };

  const onValid = async (v: ListingValues) => {
    if (images.busy)
      return void toast.info("Please wait for photos to finish uploading.");
    if (images.urls.length < 1) return setImageError("Add at least one photo");
    setImageError(undefined);
    if (needsReview) return setPending(v); // ask first
    await save(v);
  };

  return (
    <>
      <form
        onSubmit={handleSubmit(onValid)}
        noValidate
        className="max-w-3xl space-y-6"
      >
        {sold && (
          <p
            role="alert"
            className="flex items-start gap-2 rounded-xl bg-muted px-4 py-3 text-sm"
          >
            <Info className="mt-0.5 size-4 shrink-0" /> This item has been sold,
            so it can no longer be edited.
          </p>
        )}
        {blockMsg && (
          <p
            role="alert"
            className="flex items-start gap-2 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive"
          >
            <CircleAlert className="mt-0.5 size-4 shrink-0" /> {blockMsg}
          </p>
        )}
        {needsReview && (
          <p className="flex items-start gap-2 rounded-xl bg-chart-2/15 px-4 py-3 text-sm">
            <Info className="mt-0.5 size-4 shrink-0" />
            <span>
              Saving changes sends this listing back to{" "}
              <strong>pending review</strong>, and buyers can&apos;t see it
              until an admin approves it again. Orders already placed are not
              affected.
            </span>
          </p>
        )}
        {listing?.status === "rejected" && listing.rejectionReason && (
          <p className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
            <strong>Rejected: </strong>
            {listing.rejectionReason}
          </p>
        )}

        <fieldset disabled={sold || saving} className="space-y-6">
          <Card className="gap-4 p-6">
            <h2 className="font-heading text-lg font-semibold">Photos</h2>
            <ImageUploader
              initial={listing?.images}
              disabled={sold}
              error={imageError}
              onChange={setImages}
            />
          </Card>

          <Card className="gap-5 p-6">
            <h2 className="font-heading text-lg font-semibold">Details</h2>

            <Field label="Title" id="l-title" error={errors.title?.message}>
              <Input
                id="l-title"
                maxLength={150}
                placeholder="e.g. iPhone 12, 128GB, blue"
                className={inputClass}
                aria-invalid={!!errors.title}
                {...register("title")}
              />
            </Field>

            <Field
              label="Description"
              id="l-desc"
              error={errors.description?.message}
              hint="Mention condition, age, defects and what's included."
            >
              <Textarea
                id="l-desc"
                rows={6}
                className="min-h-36 rounded-xl bg-card px-4 py-3 text-base md:text-base"
                aria-invalid={!!errors.description}
                {...register("description")}
              />
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Category"
                id="l-cat"
                error={errors.categoryId?.message}
              >
                <Controller
                  control={control}
                  name="categoryId"
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                      disabled={cats.loading}
                    >
                      <SelectTrigger
                        id="l-cat"
                        className={selectClass}
                        aria-invalid={!!errors.categoryId}
                      >
                        <SelectValue
                          placeholder={
                            cats.loading ? "Loading…" : "Choose a category"
                          }
                        />
                      </SelectTrigger>
                      <SelectContent position="popper">
                        {(cats.data ?? []).map((c) => (
                          <SelectItem key={c._id} value={c._id}>
                            {c.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </Field>

              <Field
                label="Condition"
                id="l-cond"
                error={errors.condition?.message}
              >
                <Controller
                  control={control}
                  name="condition"
                  render={({ field }) => (
                    <Select
                      value={field.value ?? ""}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger
                        id="l-cond"
                        className={selectClass}
                        aria-invalid={!!errors.condition}
                      >
                        <SelectValue placeholder="Choose condition" />
                      </SelectTrigger>
                      <SelectContent position="popper">
                        {CONDITION_OPTIONS.map((c) => (
                          <SelectItem key={c.value} value={c.value}>
                            {c.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </Field>
            </div>
            {cats.error && !cats.data && (
              <p role="alert" className="text-sm text-destructive">
                Couldn&apos;t load categories.{" "}
                <button
                  type="button"
                  onClick={cats.refetch}
                  className="cursor-pointer font-semibold underline"
                >
                  Retry
                </button>
              </p>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Price (৳)"
                id="l-price"
                error={errors.price?.message}
                hint="Up to 2 decimals. Buyers pay exactly this amount."
              >
                <Input
                  id="l-price"
                  inputMode="decimal"
                  placeholder="0.00"
                  className={inputClass}
                  aria-invalid={!!errors.price}
                  {...register("price")}
                />
              </Field>
              <Field
                label="Location"
                id="l-loc"
                error={errors.location?.message}
              >
                <Input
                  id="l-loc"
                  placeholder="e.g. Chattogram"
                  className={inputClass}
                  aria-invalid={!!errors.location}
                  {...register("location")}
                />
              </Field>
            </div>
          </Card>
        </fieldset>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button asChild variant="outline" className="h-12 rounded-xl px-7">
            <Link href={LIST_HREF}>Cancel</Link>
          </Button>
          {!sold && (
            <div className="sm:w-56">
              <SubmitButton loading={saving} loadingText="Saving…">
                {props.mode === "create"
                  ? "Submit for approval"
                  : "Save changes"}
              </SubmitButton>
            </div>
          )}
        </div>
      </form>

      <ConfirmDialog
        open={!!pending}
        onOpenChange={(o) => !o && setPending(null)}
        title="Save and send back for review?"
        description="Your listing will be hidden from buyers until an admin approves it again. Orders that were already placed keep their original price and details."
        confirmLabel="Save changes"
        onConfirm={async () => {
          if (pending && !(await save(pending))) throw new Error("save failed"); // keep dialog open on failure
        }}
      />
    </>
  );
}
