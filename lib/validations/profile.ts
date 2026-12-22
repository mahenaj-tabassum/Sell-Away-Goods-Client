import { z } from "zod";

export const profileSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(100),
  phone: z
    .string()
    .trim()
    .refine(
      (v) => v === "" || /^\+?[0-9][0-9\s-]{6,14}$/.test(v),
      "Enter a valid phone number",
    ),
  address: z.string().trim().max(300, "Address is too long"),
  businessName: z.string().trim().max(100),
  businessDescription: z
    .string()
    .trim()
    .max(1000, "Keep it under 1000 characters"),
});

export type ProfileValues = z.infer<typeof profileSchema>;
