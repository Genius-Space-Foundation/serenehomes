import { z } from "zod";

export const propertySchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  status: z.enum(["SALE", "RENT"]),
  category: z.enum(["VILLA", "APARTMENT", "RESIDENTIAL", "COMMERCIAL", "LAND"]),
  price: z.coerce.number().positive("Price must be a positive number"),
  currency: z.string().default("USD"),
  beds: z.coerce.number().int().min(0, "Beds cannot be negative"),
  baths: z.coerce.number().int().min(0, "Baths cannot be negative"),
  areaSqft: z.coerce.number().positive("Area must be positive"),
  city: z.string().min(2, "City is required"),
  country: z.string().default("Ghana"),
  address: z.string().min(5, "Address is required"),
  featured: z.boolean().default(false),
  imageUrl: z.string().url("Valid image URL required").optional().or(z.literal("")),
  agentId: z.string().optional(),
});

export type PropertyInput = z.infer<typeof propertySchema>;
