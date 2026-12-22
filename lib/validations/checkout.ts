import { z } from "zod";

export const shippingSchema = z.object({
  fullName: z.string().trim().min(2, "Enter the receiver's full name").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9][0-9\s-]{6,14}$/, "Enter a valid phone number"),
  address: z.string().trim().min(5, "Enter your full address").max(300),
  city: z.string().trim().min(2, "Enter your city").max(80),
  postalCode: z.string().trim().max(10, "Postal code is too long").optional(),
});

export type ShippingValues = z.infer<typeof shippingSchema>;
