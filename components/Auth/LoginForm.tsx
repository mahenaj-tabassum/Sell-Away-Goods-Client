"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { Input } from "@/components/ui/input";
import { clearTokenCache } from "@/lib/api";
import { signIn } from "@/lib/auth-client";
import { ROUTES } from "@/lib/constants";
import { fadeUp } from "@/lib/motion";
import { getDashboardPath } from "@/lib/navigation";
import { loginSchema, type LoginValues } from "@/lib/validations/auth";
import { Field, PasswordField, SubmitButton, inputClass } from "./FormFields";
import GoogleSection from "./GoogleSection";

export default function LoginForm({
  redirectTo,
}: {
  redirectTo?: string | null;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (values: LoginValues) => {
    setLoading(true);
    const { data, error } = await signIn.email(values);

    if (error || !data) {
      toast.error(
        error?.status === 401 || error?.status === 400
          ? "Invalid email or password"
          : (error?.message ?? "Could not sign in. Please try again."),
      );
      setLoading(false);
      return;
    }

    // never reuse another user's cached API token
    clearTokenCache();

    toast.success(`Welcome back, ${data.user.name.split(" ")[0]}!`);
    router.replace(redirectTo ?? getDashboardPath(data.user.role));
    router.refresh();
  };

  return (
    <>
      <motion.div variants={fadeUp}>
        <h1 className="mt-15 text-3xl font-bold tracking-tight sm:text-4xl">
          Welcome back
        </h1>
        <p className="mt-2 text-muted-foreground">
          Log in to manage your orders, listings and wishlist.
        </p>
      </motion.div>

      <motion.form
        variants={fadeUp}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-5"
      >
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

        <Field label="Password" id="password" error={errors.password?.message}>
          <PasswordField
            id="password"
            autoComplete="current-password"
            placeholder="Your password"
            aria-invalid={!!errors.password}
            {...register("password")}
          />
        </Field>

        <SubmitButton loading={loading} loadingText="Logging in…">
          Log in
        </SubmitButton>
      </motion.form>

      <GoogleSection redirectTo={redirectTo} />

      <motion.p
        variants={fadeUp}
        className="text-center text-sm text-muted-foreground"
      >
        New to the marketplace?{" "}
        <Link
          href={ROUTES.register}
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          Create an account
        </Link>
      </motion.p>
    </>
  );
}
