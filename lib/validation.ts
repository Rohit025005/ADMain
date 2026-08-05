import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  company: z.string().max(200).optional(),
  email: z.string().email("Invalid email address"),
  inquiryType: z.string().max(100).optional(),
  message: z.string().min(1, "Message is required").max(5000),
});

export const quoteSchema = z.object({
  product: z.string().max(200).optional(),
  quantity: z.string().max(50).optional(),
  name: z.string().min(1, "Name is required").max(100),
  company: z.string().max(200).optional(),
  email: z.string().email("Invalid email address"),
  phone: z.string().max(20).optional(),
  requirements: z.string().max(5000).optional(),
  quoteType: z.string().max(50).optional(),
  customFields: z.array(
    z.object({
      key: z.string(),
      label: z.string(),
      value: z.string().max(500),
    })
  ).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type QuoteInput = z.infer<typeof quoteSchema>;