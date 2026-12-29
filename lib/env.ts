import { BUSINESS } from "@/content/site";

export interface ServerMailEnv {
  resendApiKey: string;
  toEmail: string;
  fromEmail: string;
  canSendConfirmation: boolean;
}

// Checks whether a sender address uses Resend's sandbox resend.dev domain;
// confirmation emails to visitors are disabled on resend.dev because Resend restricts delivery.
export function isVerifiedSenderDomain(fromEmail: string): boolean {
  const angleMatch = fromEmail.match(/<([^>]+)>/);
  const rawAddress = (angleMatch ? angleMatch[1] : fromEmail).trim().toLowerCase();
  const domain = rawAddress.split("@")[1] ?? "";
  if (!domain) return false;
  return domain !== "resend.dev" && !domain.endsWith(".resend.dev");
}

// Reads server-only mail configuration so secret keys never leak into client bundles.
export function getServerMailEnv(): ServerMailEnv {
  const resendApiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || BUSINESS.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    `${BUSINESS.name} <onboarding@resend.dev>`;

  return {
    resendApiKey,
    toEmail,
    fromEmail,
    canSendConfirmation: isVerifiedSenderDomain(fromEmail),
  };
}

// Returns a normalized site origin for canonical metadata, sitemap, robots, and JSON-LD.
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return "http://localhost:3000";
  return raw.replace(/\/+$/, "");
}
