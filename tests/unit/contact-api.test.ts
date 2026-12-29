import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resetRateLimitStore } from "@/lib/rate-limit";

const sendMock = vi.fn();

vi.mock("resend", () => ({
  Resend: class MockResend {
    emails = {
      send: sendMock,
    };
  },
}));

import { POST } from "@/app/api/contact/route";

function makeRequest(body: Record<string, unknown>, ip = "198.51.100.1"): Request {
  return new Request("http://localhost:3000/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": ip,
    },
    body: JSON.stringify(body),
  });
}

function validPayload(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    name: "Ananya Das",
    mobile: "+91 98611 89394",
    email: "ananya@example.com",
    service: "indoor-dome",
    message: "Please advise on camera placement for a small ground-floor shop.",
    website: "",
    startedAt: Date.now() - 8000,
    ...overrides,
  };
}

describe("POST /api/contact", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    resetRateLimitStore();
    sendMock.mockReset();
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.CONTACT_TO_EMAIL = "owner@example.com";
    process.env.CONTACT_FROM_EMAIL = "Sahoo Technology <onboarding@resend.dev>";
  });

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it("sends owner notification only when using resend.dev sender", async () => {
    sendMock.mockResolvedValueOnce({ data: { id: "email_1" }, error: null });

    const response = await POST(makeRequest(validPayload()));
    const json = (await response.json()) as { ok: boolean };

    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(sendMock).toHaveBeenCalledTimes(1);
    expect(sendMock.mock.calls[0]?.[0]).toMatchObject({
      to: "owner@example.com",
      replyTo: "ananya@example.com",
    });
  });

  it("sends confirmation email too when CONTACT_FROM_EMAIL uses a verified domain", async () => {
    process.env.CONTACT_FROM_EMAIL = "Sahoo Technology <hello@sahootech.in>";
    sendMock
      .mockResolvedValueOnce({ data: { id: "owner_1" }, error: null })
      .mockResolvedValueOnce({ data: { id: "visitor_1" }, error: null });

    const response = await POST(makeRequest(validPayload()));
    expect(response.status).toBe(200);
    expect(sendMock).toHaveBeenCalledTimes(2);
    expect(sendMock.mock.calls[1]?.[0]).toMatchObject({
      to: "ananya@example.com",
      from: "Sahoo Technology <hello@sahootech.in>",
    });
  });

  it("returns 400 with fieldErrors on bad input", async () => {
    const response = await POST(makeRequest(validPayload({ mobile: "12345" })));
    const json = (await response.json()) as { ok: boolean; fieldErrors?: Record<string, string> };

    expect(response.status).toBe(400);
    expect(json.ok).toBe(false);
    expect(json.fieldErrors?.mobile).toBeTruthy();
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("silently succeeds without sending mail when honeypot is filled", async () => {
    const response = await POST(makeRequest(validPayload({ website: "https://spam.invalid" })));
    const json = (await response.json()) as { ok: boolean };

    expect(response.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("rejects submissions completed faster than the minimum fill time", async () => {
    const response = await POST(makeRequest(validPayload({ startedAt: Date.now() - 200 })));
    expect(response.status).toBe(400);
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("enforces 5 requests per 10 minutes per IP with 429", async () => {
    sendMock.mockResolvedValue({ data: { id: "ok" }, error: null });

    for (let i = 0; i < 5; i += 1) {
      const res = await POST(makeRequest(validPayload(), "203.0.113.10"));
      expect(res.status).toBe(200);
    }

    const blocked = await POST(makeRequest(validPayload(), "203.0.113.10"));
    expect(blocked.status).toBe(429);
    expect(blocked.headers.get("Retry-After")).toBeTruthy();
  });

  it("handles Resend error objects and returns 502", async () => {
    sendMock.mockResolvedValueOnce({
      data: null,
      error: { name: "validation_error", message: "Domain not verified" },
    });

    const response = await POST(makeRequest(validPayload()));
    const json = (await response.json()) as { ok: boolean; message: string };

    expect(response.status).toBe(502);
    expect(json.ok).toBe(false);
    expect(json.message).toContain("98611 89394");
  });
});
