import { z } from "zod";

const originalUrlSchema = z
  .string()
  .trim()
  .url("Enter a valid URL.")
  .refine(
    (value) => /^https?:\/\//i.test(value),
    "Use an HTTP or HTTPS URL.",
  );

const shortCodeSchema = z
  .string()
  .trim()
  .toLowerCase()
  .refine(
    (value) => value === "" || /^[a-z0-9][a-z0-9_-]{2,31}$/.test(value),
    "Use 3–32 letters, numbers, hyphens, or underscores.",
  );

export const createLinkSchema = z.object({
  originalUrl: originalUrlSchema,
  shortCode: shortCodeSchema
    .optional()
    .transform((value) => value || undefined),
});

export const updateLinkSchema = z.object({
  id: z.number().int().positive(),
  originalUrl: originalUrlSchema,
  shortCode: shortCodeSchema.refine(
    (value) => value !== "",
    "A short code is required.",
  ),
});

export const deleteLinkSchema = z.object({
  id: z.number().int().positive(),
});

export type CreateLinkInput = z.infer<typeof createLinkSchema>;
export type UpdateLinkInput = z.infer<typeof updateLinkSchema>;
export type DeleteLinkInput = z.infer<typeof deleteLinkSchema>;

export type LinkActionResult =
  | { success: true }
  | { success: false; error: string };
