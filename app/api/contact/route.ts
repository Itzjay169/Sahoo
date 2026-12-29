import { NextResponse } from "next/server";
import { Resend } from "resend";
import { BUSINESS, getServiceBySlug } from "@/content/site";
import { ContactConfirmation } from "@/emails/ContactConfirmation";
import { ContactNotification } from "@/emails/ContactNotification";
import {
  contactSchema,
  MAX_CONTACT_BODY_BYTES,
  MIN_FORM_FILL_MS,
  normalizeIndianMobile,
  type ContactApiResponse,
  type ContactFormInput,
} from "@/lib/contact-schema";
import { getServerMailEnv } from "@/lib/env";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

// Handles CCTV enquiry submissions with payload cap, rate limiting, honeypot, minimum fill-time
// check, shared Zod v4 validation, and Resend email dispatch using explicit error inspection.
export async function POST(request: Request): Promise<NextResponse<ContactApiResponse>> {
  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_CONTACT_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, message: "Your request is too large. Please shorten your message." },
      { status: 413 },
    );
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Could not read your request. Please try again." },
      { status: 400 },
    );
  }

  if (Buffer.byteLength(rawText, "utf8") > MAX_CONTACT_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, message: "Your request is too large. Please shorten your message." },
      { status: 413 },
    );
  }

  let body: unknown;
  try {
    body = JSON.parse(rawText);
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request format. Please reload the page and try again." },
      { status: 400 },
    );
  }

  const clientIp = getClientIp(request.headers);
  const limit = checkRateLimit(clientIp);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: `Too many enquiries from this connection. Please try again in ${limit.retryAfterSeconds} seconds or call ${BUSINESS.phoneDisplay}.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      },
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof ContactFormInput, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !(key in fieldErrors)) {
        fieldErrors[key as keyof ContactFormInput] = issue.message;
      }
    }
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 },
    );
  }

  const data = parsed.data;

  // Quietly succeed for bots filling the hidden honeypot field so automated probes stop retrying.
  if (data.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: `Thank you. Your enquiry has been received by ${BUSINESS.name}.`,
    });
  }

  const elapsedMs = Date.now() - data.startedAt;
  if (elapsedMs < MIN_FORM_FILL_MS || elapsedMs > 24 * 60 * 60 * 1000) {
    return NextResponse.json(
      {
        ok: false,
        message: `Please take a moment to review your message and submit again, or call ${BUSINESS.phoneDisplay}.`,
      },
      { status: 400 },
    );
  }

  const mailEnv = getServerMailEnv();
  if (!mailEnv.resendApiKey) {
    return NextResponse.json(
      {
        ok: false,
        message: `Online enquiry email is not configured yet. Please call or WhatsApp ${BUSINESS.phoneDisplay}.`,
      },
      { status: 503 },
    );
  }

  const serviceItem = getServiceBySlug(data.service);
  const serviceLabel = serviceItem?.title ?? data.service;
  const normalizedMobile = normalizeIndianMobile(data.mobile);
  const submittedAt = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date());

  const resend = new Resend(mailEnv.resendApiKey);

  try {
    const { error: notifyError } = await resend.emails.send({
      from: mailEnv.fromEmail,
      to: mailEnv.toEmail,
      subject: `New CCTV enquiry: ${serviceLabel} — ${data.name}`,
      replyTo: data.email || undefined,
      react: ContactNotification({
        name: data.name,
        mobile: normalizedMobile,
        email: data.email,
        serviceLabel,
        message: data.message,
        submittedAt,
      }),
    });

    if (notifyError) {
      return NextResponse.json(
        {
          ok: false,
          message: `We could not send your enquiry right now. Your details are still in the form—please call or WhatsApp ${BUSINESS.phoneDisplay}.`,
        },
        { status: 502 },
      );
    }

    // Only dispatch visitor confirmation when the sender uses a verified non-resend.dev domain.
    if (mailEnv.canSendConfirmation && data.email) {
      const { error: confirmError } = await resend.emails.send({
        from: mailEnv.fromEmail,
        to: data.email,
        subject: `Enquiry received — ${BUSINESS.name}`,
        react: ContactConfirmation({
          name: data.name,
          serviceLabel,
        }),
      });
      if (confirmError) {
        console.error("Resend confirmation email failed:", confirmError.message);
      }
    }

    return NextResponse.json({
      ok: true,
      message: `Thank you, ${data.name}. Your enquiry has been sent to ${BUSINESS.name}. You can also call ${BUSINESS.phoneDisplay} for urgent help.`,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: `We could not send your enquiry right now. Your details are still in the form—please call or WhatsApp ${BUSINESS.phoneDisplay}.`,
      },
      { status: 502 },
    );
  }
}
