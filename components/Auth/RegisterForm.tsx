"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "react-toastify";
import { ShoppingBag, Store } from "lucide-react";
import { Input } from "@/components/ui/input";
import { signUp } from "@/lib/auth-client";
import { ROUTES } from "@/lib/constants";
import { fadeUp } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { registerSchema, type RegisterValues } from "@/lib/validations/auth";
import { Field, PasswordField, SubmitButton, inputClass } from "./FormFields";
import GoogleSection from "./GoogleSection";
import ImageUpload from "./ImageUpload";
import { uploadFile, clearTokenCache } from "@/lib/api";

const ROLE_OPTIONS = [
  {
    value: "buy",
    label: "I want to Buy",
    hint: "Browse and purchase",
    Icon: ShoppingBag,
  },
  {
    value: "sell",
    label: "I want to Sell",
    hint: "Needs admin approval",
    Icon: Store,
  },
] as const;

export default function RegisterForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { accountType: "buy" },
  });

  const accountType = useWatch({ control, name: "accountType" });

  const onSubmit = async (values: RegisterValues) => {
    setLoading(true);
    const selling = values.accountType === "sell";

    try {
      // 1. Upload the avatar through the Express API (public, rate limited)
      const { image } = await uploadFile(
        "/uploads/register-image",
        values.profileImage,
      );
      if (!image) throw new Error("Image upload failed.");

      // 2. Create the account. The SERVER decides the role from `accountType`.
      const { data, error } = await signUp.email({
        name: values.name,
        email: values.email,
        password: values.password,
        image: image.url,
        accountType: selling ? "sell" : "buy",
        businessName: selling ? values.businessName : undefined,
      });
      clearTokenCache();

      if (error || !data) {
        throw new Error(
          error?.message?.toLowerCase().includes("exist")
            ? "An account with this email already exists"
            : (error?.message ?? "Could not create your account."),
        );
      }

      toast.success(
        selling
          ? "Account created! Your seller application is pending admin approval."
          : "Account created. Welcome aboard!",
      );
      router.replace(selling ? ROUTES.sellerStatus : ROUTES.dashboardUser);
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong.");
      setLoading(false);
    }
  };

  return (
    <>
      <motion.div className="mt-15" variants={fadeUp}>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Create your account
        </h1>
        <p className="mt-2 text-muted-foreground">
          Join the community and start buying or selling today.
        </p>
      </motion.div>

      <motion.form
        variants={fadeUp}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-5"
      >
        <Field label="Full name" id="name" error={errors.name?.message}>
          <Input
            id="name"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={!!errors.name}
            className={inputClass}
            {...register("name")}
          />
        </Field>

        <Field label="Email" id="email" error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            className={inputClass}
            {...register("email")}
          />
        </Field>

        <Field
          label="Password"
          id="password"
          error={errors.password?.message}
          hint="At least 6 characters with one uppercase and one lowercase letter."
        >
          <PasswordField
            id="password"
            autoComplete="new-password"
            placeholder="Create a password"
            aria-invalid={!!errors.password}
            {...register("password")}
          />
        </Field>

        <Controller
          control={control}
          name="profileImage"
          render={({ field }) => (
            <Field
              label="Profile image"
              id="profileImage"
              error={errors.profileImage?.message}
            >
              <ImageUpload
                id="profileImage"
                file={field.value}
                onChange={field.onChange}
                inputRef={field.ref}
              />
            </Field>
          )}
        />

        {/* Role */}
        <Controller
          control={control}
          name="accountType"
          render={({ field }) => (
            <div
              role="radiogroup"
              aria-label="Account type"
              className="grid grid-cols-2 gap-3"
            >
              {ROLE_OPTIONS.map(({ value, label, hint, Icon }) => {
                const active = field.value === value;
                return (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => field.onChange(value)}
                    className={cn(
                      "flex cursor-pointer items-center gap-2.5 rounded-xl border-[1.5px] bg-card px-3 py-2.5 text-left transition-colors",
                      active
                        ? "border-primary bg-accent"
                        : "border-border hover:border-primary/50",
                    )}
                  >
                    <Icon
                      className={cn(
                        "size-5 shrink-0",
                        active ? "text-primary" : "text-muted-foreground",
                      )}
                    />
                    <span>
                      <span className="block text-sm font-semibold">
                        {label}
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        {hint}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        />

        {/* Business name (sellers only) */}
        <AnimatePresence initial={false}>
          {accountType === "sell" && (
            <motion.div
              key="business"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <Field
                label="Shop or business name"
                id="businessName"
                error={errors.businessName?.message}
                hint="Shown on your listings once an admin approves you."
              >
                <Input
                  id="businessName"
                  placeholder="e.g. Rahim's Furniture"
                  aria-invalid={!!errors.businessName}
                  className={inputClass}
                  {...register("businessName")}
                />
              </Field>
            </motion.div>
          )}
        </AnimatePresence>

        <SubmitButton loading={loading} loadingText="Creating account…">
          {accountType === "sell" ? "Create seller account" : "Create account"}
        </SubmitButton>
      </motion.form>

      <GoogleSection />

      <motion.p
        variants={fadeUp}
        className="text-center text-sm text-muted-foreground"
      >
        Already have an account?{" "}
        <Link
          href={ROUTES.login}
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          Log in
        </Link>
      </motion.p>
    </>
  );
}
