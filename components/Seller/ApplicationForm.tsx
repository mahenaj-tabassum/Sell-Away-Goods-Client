"use client";

import { useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { Field, SubmitButton, inputClass } from "@/components/Auth/FormFields";
import DocumentUpload from "@/components/Dashboard/Shared/DocumentUpload";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ApiError, uploadFile } from "@/lib/api";
import {
  applicationSchema,
  type ApplicationValues,
} from "@/lib/validations/seller";
import { submitApplication } from "@/services/seller-applications";

const FIELDS = ["businessName", "businessDescription"] as const;

export default function ApplicationForm({
  onSubmitted,
}: {
  onSubmitted: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const uploaded = useRef<{ file: File; url: string } | null>(null); // never re-upload the same file on retry (max 5 per user)

  const {
    register,
    control,
    handleSubmit,
    setError,
    watch,
    formState: { errors },
  } = useForm<ApplicationValues>({ resolver: zodResolver(applicationSchema) });
  const description = watch("businessDescription") ?? "";

  const onSubmit = async (values: ApplicationValues) => {
    setLoading(true);
    try {
      if (uploaded.current?.file !== values.document) {
        const { document } = await uploadFile(
          "/uploads/document",
          values.document,
        );
        if (!document) throw new Error("Document upload failed.");
        uploaded.current = { file: values.document, url: document.url };
      }
      await submitApplication({
        businessName: values.businessName,
        businessDescription: values.businessDescription,
        nidOrDocument: uploaded.current.url,
      });
      toast.success("Application submitted. We'll notify you after review.");
      onSubmitted();
    } catch (e) {
      if (e instanceof ApiError) {
        e.errors?.forEach(({ field, message }) => {
          if ((FIELDS as readonly string[]).includes(field))
            setError(field as (typeof FIELDS)[number], { message });
        });
        toast.error(e.message);
      } else {
        toast.error(e instanceof Error ? e.message : "Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <Field
        label="Business or shop name"
        id="businessName"
        error={errors.businessName?.message}
      >
        <Input
          id="businessName"
          className={inputClass}
          aria-invalid={!!errors.businessName}
          {...register("businessName")}
        />
      </Field>
      <Field
        label="About your business"
        id="businessDescription"
        error={errors.businessDescription?.message}
        hint={`${description.length}/1000`}
      >
        <Textarea
          id="businessDescription"
          rows={4}
          className="min-h-28 rounded-xl bg-card px-4 py-3 text-base md:text-base"
          placeholder="What do you plan to sell?"
          aria-invalid={!!errors.businessDescription}
          {...register("businessDescription")}
        />
      </Field>
      <Controller
        control={control}
        name="document"
        render={({ field }) => (
          <Field
            label="NID or business document"
            id="document"
            error={errors.document?.message}
            hint="Private. Only you and the admin team can see it."
          >
            <DocumentUpload
              id="document"
              file={field.value}
              onChange={field.onChange}
              inputRef={field.ref}
            />
          </Field>
        )}
      />
      <SubmitButton loading={loading} loadingText="Submitting…">
        Submit application
      </SubmitButton>
    </form>
  );
}
