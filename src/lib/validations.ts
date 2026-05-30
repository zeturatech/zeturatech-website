import * as z from "zod";

export const contactFormSchema = z.object({
  fullName: z.string().min(2, { message: "Name must be at least 2 characters." }),
  companyName: z.string().optional(),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().optional(),
  city: z.string().optional(),
  websiteUrl: z.string().url({ message: "Please enter a valid URL." }).optional().or(z.literal("")),
  serviceInterest: z.string().optional(),
  budgetRange: z.string().optional(),
  message: z.string().min(10, { message: "Please provide a bit more detail (at least 10 characters)." }),
});

export const freeAuditFormSchema = z.object({
  fullName: z.string().min(2, { message: "Name must be at least 2 characters." }),
  companyName: z.string().min(2, { message: "Company name is required for an audit." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number." }),
  city: z.string().min(2, { message: "City is required." }),
  websiteUrl: z.string().url({ message: "Please enter a valid URL to audit." }),
  industry: z.string().min(2, { message: "Please specify your industry." }),
  mainChallenge: z.string().min(10, { message: "Please describe your main challenge." }),
  serviceInterest: z.string().optional(),
});
