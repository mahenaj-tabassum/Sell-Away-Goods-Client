import { z } from "zod";

const password = z
  .string()
  .min(6, "Use at least 6 characters")
  .regex(/[A-Z]/, "Add at least one uppercase letter")
  .regex(/[a-z]/, "Add at least one lowercase letter");

const profileImage = z
  .instanceof(File, { error: "Upload a profile image" })
  .refine(
    (f) => ["image/jpeg", "image/png", "image/webp"].includes(f.type),
    "Only JPG, PNG or WebP images are allowed",
  )
  .refine((f) => f.size <= 2 * 1024 * 1024, "Image must be under 2 MB");

export const loginSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
});

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Enter your full name"),
    email: z.email("Enter a valid email address"),
    password,
    profileImage,
    accountType: z.enum(["buy", "sell"]),
    businessName: z.string().trim().optional(),
  })
  .refine(
    (d) => d.accountType !== "sell" || (d.businessName?.length ?? 0) >= 2,
    {
      path: ["businessName"],
      message: "Enter your shop or business name",
    },
  );

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
