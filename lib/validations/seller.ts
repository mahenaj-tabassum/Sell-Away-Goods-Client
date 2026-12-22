import { z } from "zod";

export const DOC_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
];

export const applicationSchema = z.object({
  businessName: z.string().trim().min(2, "Enter your business name").max(100),
  businessDescription: z
    .string()
    .trim()
    .min(10, "Describe your business in at least 10 characters")
    .max(1000, "Keep it under 1000 characters"),
  document: z
    .instanceof(File, { error: "Upload your NID or business document" })
    .refine(
      (f) => DOC_TYPES.includes(f.type),
      "Only JPG, PNG, WebP or PDF files are allowed",
    )
    .refine((f) => f.size <= 4 * 1024 * 1024, "File must be under 4 MB"),
});

export type ApplicationValues = z.infer<typeof applicationSchema>;
