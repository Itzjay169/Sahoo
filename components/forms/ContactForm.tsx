"use client";

import { Button } from "@astryxdesign/core/Button";
import { Selector } from "@astryxdesign/core/Selector";
import { TextArea } from "@astryxdesign/core/TextArea";
import { TextInput } from "@astryxdesign/core/TextInput";
import { AlertCircle, CheckCircle2, Phone } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { BUSINESS, getServiceBySlug, SERVICES } from "@/content/site";
import {
  contactSchema,
  type ContactApiResponse,
  type ContactFormInput,
  type ServiceSlug,
} from "@/lib/contact-schema";

type FieldErrors = Partial<Record<keyof ContactFormInput, string>>;

const SERVICE_OPTIONS = SERVICES.map((service) => ({
  value: service.slug,
  label: service.title,
}));

// Contact enquiry form built with Astryx accessible controls and the exact Zod v4 schema
// shared with POST /api/contact; preserves typed inputs on error and surfaces the phone number.
export function ContactForm() {
  const searchParams = useSearchParams();
  const initialSlug = getServiceBySlug(searchParams.get("service"))?.slug;

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const service = selectedService ?? initialSlug ?? SERVICES[0].slug;
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const startedAtRef = useRef<number>(0);

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const clearError = (field: keyof ContactFormInput) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedbackMessage("");

    const payload: ContactFormInput = {
      name,
      mobile,
      email,
      service: service as ServiceSlug,
      message,
      website,
      startedAt: startedAtRef.current || Date.now() - 3000,
    };

    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !(key in nextErrors)) {
          nextErrors[key as keyof ContactFormInput] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setStatus("error");
      setFeedbackMessage("Please check the highlighted fields and try again.");
      return;
    }

    setFieldErrors({});
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as ContactApiResponse;

      if (!response.ok || !result.ok) {
        if (result.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }
        setStatus("error");
        setFeedbackMessage(
          result.message ||
            `Could not send your enquiry. Your details are kept here—please call ${BUSINESS.phoneDisplay}.`,
        );
        return;
      }

      setStatus("success");
      setFeedbackMessage(
        result.message ||
          `Thank you. Your enquiry has been sent to ${BUSINESS.name}.`,
      );
      setName("");
      setMobile("");
      setEmail("");
      setMessage("");
      setWebsite("");
      startedAtRef.current = Date.now();
    } catch {
      setStatus("error");
      setFeedbackMessage(
        `Network error while sending your enquiry. Your input is kept safely—please call or WhatsApp ${BUSINESS.phoneDisplay}.`,
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[var(--line-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8"
      aria-labelledby="contact-form-heading"
    >
      <h2
        id="contact-form-heading"
        className="font-display text-2xl font-extrabold text-[var(--ink-primary)]"
      >
        Send an enquiry
      </h2>
      <p className="mt-2 text-sm text-[var(--ink-secondary)]">
        Share your location and camera needs. Fields marked optional can be left
        blank.
      </p>

      {/* Visually hidden honeypot trap for automated spam bots */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website-field">Website</label>
        <input
          id="contact-website-field"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      <div className="mt-6 space-y-5">
        <TextInput
          label="Full name"
          htmlName="name"
          value={name}
          onChange={(value) => {
            setName(value);
            clearError("name");
          }}
          placeholder="Your name"
          isRequired
          width="100%"
          size="lg"
          autoComplete="name"
          statusVariant="detached"
          status={
            fieldErrors.name
              ? { type: "error", message: fieldErrors.name }
              : undefined
          }
        />

        <TextInput
          label="Mobile number"
          htmlName="mobile"
          type="tel"
          inputMode="tel"
          value={mobile}
          onChange={(value) => {
            setMobile(value);
            clearError("mobile");
          }}
          placeholder="10-digit Indian mobile (e.g. 98611 89394)"
          isRequired
          width="100%"
          size="lg"
          autoComplete="tel"
          statusVariant="detached"
          status={
            fieldErrors.mobile
              ? { type: "error", message: fieldErrors.mobile }
              : undefined
          }
        />

        <TextInput
          label="Email address"
          htmlName="email"
          type="email"
          inputMode="email"
          value={email}
          onChange={(value) => {
            setEmail(value);
            clearError("email");
          }}
          placeholder="you@example.com"
          isOptional
          width="100%"
          size="lg"
          autoComplete="email"
          statusVariant="detached"
          status={
            fieldErrors.email
              ? { type: "error", message: fieldErrors.email }
              : undefined
          }
        />

        <Selector
          label="Service needed"
          htmlName="service"
          options={SERVICE_OPTIONS}
          value={service}
          onChange={(value) => {
            setSelectedService(value);
            clearError("service");
          }}
          isRequired
          width="100%"
          size="lg"
          statusVariant="detached"
          status={
            fieldErrors.service
              ? { type: "error", message: fieldErrors.service }
              : undefined
          }
        />

        <TextArea
          label="Message"
          htmlName="message"
          value={message}
          onChange={(value) => {
            setMessage(value);
            clearError("message");
          }}
          placeholder="Tell us about your property (home, shop, office) and what you need help with."
          rows={4}
          isRequired
          width="100%"
          size="lg"
          statusVariant="detached"
          status={
            fieldErrors.message
              ? { type: "error", message: fieldErrors.message }
              : undefined
          }
        />
      </div>

      {status === "success" && feedbackMessage && (
        <div
          role="status"
          className="mt-6 flex items-start gap-3 border border-[var(--status-success)] bg-[var(--status-success-bg)] p-4 text-sm text-[var(--status-success)]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>{feedbackMessage}</p>
        </div>
      )}

      {status === "error" && feedbackMessage && (
        <div
          role="alert"
          className="mt-6 flex flex-col gap-2 border border-[var(--status-error)] bg-[var(--status-error-bg)] p-4 text-sm text-[var(--status-error)]"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p>{feedbackMessage}</p>
          </div>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex w-fit items-center gap-1.5 font-semibold underline"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            Call {BUSINESS.phoneDisplay}
          </a>
        </div>
      )}

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <Button
          type="submit"
          label={status === "sending" ? "Sending enquiry…" : "Send enquiry"}
          variant="primary"
          size="lg"
          isLoading={status === "sending"}
          isDisabled={status === "sending"}
        />
        <span className="text-xs text-[var(--ink-muted)]">
          Or call{" "}
          <a
            href={BUSINESS.phoneHref}
            className="font-semibold text-[var(--ink-primary)] underline"
          >
            {BUSINESS.phoneDisplay}
          </a>
        </span>
      </div>
    </form>
  );
}
