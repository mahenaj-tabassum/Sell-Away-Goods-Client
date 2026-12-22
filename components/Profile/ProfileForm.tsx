"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Trash2, Upload } from "lucide-react";
import { toast } from "react-toastify";
import { Field, SubmitButton, inputClass } from "@/components/Auth/FormFields";
import ErrorState from "@/components/Shared/ErrorState";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useApiQuery } from "@/hooks/useApiQuery";
import { ApiError, uploadFile } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { profileSchema, type ProfileValues } from "@/lib/validations/profile";
import { getInitials } from "@/lib/utils";
import { getProfile, updateProfile, type Profile } from "@/services/profile";

function Form({
  profile,
  isSeller,
  onSaved,
}: {
  profile: Profile;
  isSeller: boolean;
  onSaved: () => void;
}) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState<string | null>(
    profile.profileImage ?? null,
  );
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const initial: ProfileValues = {
    name: profile.name ?? "",
    phone: profile.phone ?? "",
    address: profile.address ?? "",
    businessName: profile.businessName ?? "",
    businessDescription: profile.businessDescription ?? "",
  };
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: initial,
  });

  const pickImage = async (file?: File) => {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type))
      return toast.error("Only JPG, PNG or WebP images are allowed.");
    if (file.size > 2 * 1024 * 1024)
      return toast.error("Image must be under 2 MB.");
    setUploading(true);
    try {
      const { image: img } = await uploadFile("/uploads/profile-image", file);
      if (img) setImage(img.url);
    } catch (e) {
      toast.error(e instanceof ApiError ? e.message : "Image upload failed.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const onSubmit = async (values: ProfileValues) => {
    if (isSeller && values.businessName.length < 2)
      return setError("businessName", { message: "Enter your business name" });

    const changes: Partial<Profile> = {};
    (["name", "phone", "address"] as const).forEach((k) => {
      if (values[k] !== initial[k]) changes[k] = values[k];
    });
    if (isSeller)
      (["businessName", "businessDescription"] as const).forEach((k) => {
        if (values[k] !== initial[k]) changes[k] = values[k];
      });
    if (image !== (profile.profileImage ?? null)) changes.profileImage = image;
    if (Object.keys(changes).length === 0)
      return toast.info("Nothing to save.");

    setSaving(true);
    try {
      await updateProfile(changes);
      // keep the navbar session in sync with the new name / photo
      await authClient.updateUser({ name: values.name, image }).catch(() => {});
      toast.success("Profile updated");
      onSaved();
      router.refresh();
    } catch (e) {
      if (e instanceof ApiError) {
        e.errors?.forEach(({ field, message }) =>
          setError(field as keyof ProfileValues, { message }),
        );
        toast.error(e.message);
      } else toast.error("Could not save your profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <Card className="gap-5 p-6">
        <h2 className="font-heading text-lg font-semibold">Photo</h2>
        <div className="flex items-center gap-4">
          <Avatar className="size-20">
            <AvatarImage src={image ?? undefined} alt="" />
            <AvatarFallback className="bg-accent text-lg font-semibold text-primary">
              {getInitials(profile.name)}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
              className="cursor-pointer gap-2"
            >
              {uploading ? (
                <LoaderCircle className="animate-spin" />
              ) : (
                <Upload />
              )}{" "}
              Change photo
            </Button>
            {image && (
              <Button
                type="button"
                variant="ghost"
                onClick={() => setImage(null)}
                className="cursor-pointer gap-2 text-destructive hover:text-destructive"
              >
                <Trash2 /> Remove
              </Button>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            aria-label="Choose profile photo"
            onChange={(e) => pickImage(e.target.files?.[0])}
          />
        </div>
      </Card>

      <Card className="gap-5 p-6">
        <h2 className="font-heading text-lg font-semibold">Personal details</h2>
        <Field label="Full name" id="p-name" error={errors.name?.message}>
          <Input
            id="p-name"
            className={inputClass}
            aria-invalid={!!errors.name}
            {...register("name")}
          />
        </Field>
        <Field label="Email" id="p-email" hint="Your email can't be changed.">
          <Input
            id="p-email"
            value={profile.email}
            readOnly
            disabled
            className={inputClass}
          />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Phone" id="p-phone" error={errors.phone?.message}>
            <Input
              id="p-phone"
              type="tel"
              placeholder="01XXXXXXXXX"
              className={inputClass}
              aria-invalid={!!errors.phone}
              {...register("phone")}
            />
          </Field>
          <Field label="Address" id="p-address" error={errors.address?.message}>
            <Input
              id="p-address"
              className={inputClass}
              aria-invalid={!!errors.address}
              {...register("address")}
            />
          </Field>
        </div>
      </Card>

      {isSeller && (
        <Card className="gap-5 p-6">
          <h2 className="font-heading text-lg font-semibold">
            Business details
          </h2>
          <Field
            label="Business name"
            id="p-biz"
            error={errors.businessName?.message}
          >
            <Input
              id="p-biz"
              className={inputClass}
              aria-invalid={!!errors.businessName}
              {...register("businessName")}
            />
          </Field>
          <Field
            label="Business description"
            id="p-bizdesc"
            error={errors.businessDescription?.message}
          >
            <Textarea
              id="p-bizdesc"
              rows={4}
              className="min-h-28 rounded-xl bg-card px-4 py-3 text-base md:text-base"
              {...register("businessDescription")}
            />
          </Field>
        </Card>
      )}

      <div className="max-w-xs">
        <SubmitButton loading={saving} loadingText="Saving…">
          Save changes
        </SubmitButton>
      </div>
    </form>
  );
}

export default function ProfileForm({
  isSeller = false,
}: {
  isSeller?: boolean;
}) {
  const q = useApiQuery("profile", getProfile);
  if (q.loading && !q.data)
    return (
      <div className="max-w-2xl space-y-6">
        <Skeleton className="h-36 rounded-xl" />
        <Skeleton className="h-80 rounded-xl" />
      </div>
    );
  if (!q.data) return <ErrorState message={q.error} onRetry={q.refetch} />;
  return (
    <div className="max-w-2xl">
      <Form profile={q.data} isSeller={isSeller} onSaved={q.refetch} />
    </div>
  );
}
