import * as z from "zod";

// zod validation schema for contact page
export const contactSchema = z.object({
  name: z
    .string()
    .nonempty("Name is required")
    .min(2, "Name must be at least 3 characters"),
  email: z
    .string()
    .nonempty("Email is required")
    .email("Invalid email address"),
  subject: z
    .string()
    .nonempty("Subject is required")
    .min(2, "Subject must be at least 2 characters"),
  phone: z
    .string()
    .nonempty("Phone is required")
    .regex(/^\d{10}$/, "Phone number must be 10 digits"),
  message: z
    .string()
    .nonempty("Message is required")
    .min(10, "Message must be at least 10 characters"),
});

export type ContactFormData = z.infer<typeof contactSchema>;
