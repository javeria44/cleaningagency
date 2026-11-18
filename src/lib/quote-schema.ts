import { z } from "zod";

export const cleaningServices = [
  "Residential Cleaning",
  "Commercial Cleaning",
  "Office Cleaning",
  "Deep Cleaning",
  "Kitchen & Bathroom Cleaning",
  "General Cleaning",
] as const;

export const propertyTypes = ["Residential", "Commercial", "Office", "Other"] as const;

export const quoteRequestSchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  phone: z.string().trim().min(6, "Please enter a valid phone number.").max(40),
  service_required: z.enum(cleaningServices),
  property_type: z.enum(propertyTypes),
  address: z.string().trim().min(5, "Please enter the property address.").max(300),
  message: z.string().trim().max(2000),
});

export type QuoteRequest = z.infer<typeof quoteRequestSchema>;