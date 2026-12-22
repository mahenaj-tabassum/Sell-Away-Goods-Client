import { z } from "zod";

export const listingSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, "Title must be at least 5 characters")
    .max(150, "Title is too long"),
  description: z
    .string()
    .trim()
    .min(20, "Describe the item in at least 20 characters")
    .max(5000, "Description is too long"),
  price: z
    .string()
    .trim()
    .regex(/^\d+(\.\d{1,2})?$/, "Enter a valid price with up to 2 decimals")
    .refine((v) => Number(v) > 0, "Price must be greater than 0"),
  categoryId: z.string().min(1, "Choose a category"),
  condition: z.enum(["new", "like-new", "used", "refurbished"], {
    error: "Choose the condition",
  }),
  location: z.string().trim().min(2, "Enter where the item is").max(100),
});

export type ListingValues = z.infer<typeof listingSchema>;
