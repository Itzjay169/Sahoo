import { z } from "zod";
import { SERVICES } from "@/content/site";

export const INDIAN_MOBILE_REGEX = /^(?:\+91[\s-]?)?[6-9]\d{9}$/;
export const MIN_FORM_FILL_MS = 2500;
export const MAX_CONTACT_BODY_BYTES = 16 * 1024;

const SERVICE_SLUGS = SERVICES.map((service) => service.slug) as [
  (typeof SERVICES)[number]["slug"],
  ...(typeof SERVICES)[number]["slug"][],
];

// Normalizes Indian mobile numbers to +91XXXXXXXXXX so the server validates and emails
// a consistent dialable format regardless of whether the visitor typed spaces or dashes.
export function normalizeIndianMobile(raw: string): string {
  const compact = raw.trim().replace(/[\s-]/g, "");
  if (compact.startsWith("+91")) {
    return compact;
  }
  return `+91${compact}`;
}

// Single Zod v4 schema shared by the browser form and POST /api/contact route handler;
// keeping validation unified prevents client/server drift on mobile, email, or service slugs.
export const contactSchema = z.object({
  name: z
    .string({ error: "Please enter your name." })
    .trim()
    .min(2, { error: "Please enter at least 2 characters for your name." })
    .max(80, { error: "Name must be 80 characters or fewer." }),
  mobile: z
    .string({ error: "Please enter your mobile number." })
    .trim()
    .transform((value) => value.replace(/[\s-]/g, ""))
    .refine((value) => INDIAN_MOBILE_REGEX.test(value), {
      error: "Enter a valid 10-digit Indian mobile number starting with 6–9 (optional +91).",
    }),
  email: z
    .string()
    .trim()
    .max(120, { error: "Email must be 120 characters or fewer." })
    .refine(
      (value) => value === "" || z.email().safeParse(value).success,
      { error: "Please enter a valid email address or leave it blank." },
    )
    .optional()
    .default(""),
  service: z.enum(SERVICE_SLUGS, {
    error: "Please select the service you need.",
  }),
  message: z
    .string({ error: "Please tell us what you need help with." })
    .trim()
    .min(10, { error: "Please share at least 10 characters about your requirement." })
    .max(1500, { error: "Message must be 1500 characters or fewer." }),
  website: z.string().max(200).optional().default(""),
  startedAt: z
    .number({ error: "Form session missing. Please refresh and try again." })
    .finite()
    .positive(),
});

export type ContactFormInput = z.input<typeof contactSchema>;
export type ContactSubmission = z.output<typeof contactSchema>;
export type ServiceSlug = (typeof SERVICES)[number]["slug"];

export interface ContactApiResponse {
  ok: boolean;
  message: string;
  fieldErrors?: Partial<Record<keyof ContactFormInput, string>>;
}
