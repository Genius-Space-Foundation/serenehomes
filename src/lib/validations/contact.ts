import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  intent: z.enum(["general", "buy", "sell", "call"]).default("general"),
  preferredDate: z.string().optional(),
  preferredTime: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;

