"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { Field, SubmitButton, inputClass } from "@/components/Auth/FormFields";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactValues } from "@/lib/validations/contact";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700)); // UI only: no backend endpoint yet
    toast.success("Message sent! We'll reply within one business day.");
    reset();
    setLoading(false);
  };

  return (
    <Card className="p-6 sm:p-8">
      <h2 className="font-heading text-2xl font-bold">Send us a message</h2>
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-6 space-y-5"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Name" id="c-name" error={errors.name?.message}>
            <Input
              id="c-name"
              autoComplete="name"
              className={inputClass}
              aria-invalid={!!errors.name}
              {...register("name")}
            />
          </Field>
          <Field label="Email" id="c-email" error={errors.email?.message}>
            <Input
              id="c-email"
              type="email"
              autoComplete="email"
              className={inputClass}
              aria-invalid={!!errors.email}
              {...register("email")}
            />
          </Field>
        </div>
        <Field label="Subject" id="c-subject" error={errors.subject?.message}>
          <Input
            id="c-subject"
            className={inputClass}
            aria-invalid={!!errors.subject}
            {...register("subject")}
          />
        </Field>
        <Field label="Message" id="c-message" error={errors.message?.message}>
          <Textarea
            id="c-message"
            rows={5}
            className="min-h-32 rounded-xl bg-card px-4 py-3 text-base md:text-base"
            aria-invalid={!!errors.message}
            {...register("message")}
          />
        </Field>
        <SubmitButton loading={loading} loadingText="Sending…">
          Send message
        </SubmitButton>
      </form>
    </Card>
  );
}
