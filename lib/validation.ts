import { z } from "zod";

export const contactFormSchema = z.object({
  nameInHighSchool: z
    .string()
    .trim()
    .min(1, "Name in high school is required")
    .max(200, "Name is too long"),
  presentName: z
    .string()
    .trim()
    .min(1, "Present name is required")
    .max(200, "Name is too long"),
  spousePartnerName: z
    .string()
    .trim()
    .max(200, "Name is too long")
    .optional()
    .or(z.literal("")),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(254, "Email is too long"),
  address: z
    .string()
    .trim()
    .min(1, "Address is required")
    .max(500, "Address is too long"),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long")
    .optional()
    .or(z.literal("")),
  additionalInfo: z
    .string()
    .trim()
    .max(2000, "Additional information must be 2000 characters or fewer")
    .optional()
    .or(z.literal("")),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export const SHEET_HEADERS = [
  "Timestamp",
  "Name in High School (Last Name, First Name)",
  "Present Name",
  "Spouse or Partner's Name",
  "Email",
  "Address",
  "Phone Number",
  "Additional Information You May Want To Share",
] as const;

export const SHEET_COLUMN_COUNT = SHEET_HEADERS.length;
