import { describe, expect, it } from "vitest";
import { contactSchema, normalizeIndianMobile } from "@/lib/contact-schema";

const validBase = {
  name: "Ramesh Patel",
  mobile: "9861189394",
  email: "ramesh@example.com",
  service: "outdoor-bullet" as const,
  message: "Need four cameras covering the front gate and driveway.",
  website: "",
  startedAt: Date.now() - 5000,
};

describe("contactSchema", () => {
  it("accepts valid 10-digit Indian mobile numbers starting 6-9", () => {
    for (const mobile of ["6000000000", "7123456789", "81234 56789", "+91 98611-89394", "+919861189394"]) {
      const result = contactSchema.safeParse({ ...validBase, mobile });
      expect(result.success).toBe(true);
    }
  });

  it("rejects invalid Indian mobile numbers", () => {
    for (const mobile of ["5123456789", "1234567890", "986118939", "98611893941", "+19861189394", "abcdefghij"]) {
      const result = contactSchema.safeParse({ ...validBase, mobile });
      expect(result.success).toBe(false);
    }
  });

  it("allows empty optional email and rejects malformed email", () => {
    expect(contactSchema.safeParse({ ...validBase, email: "" }).success).toBe(true);
    expect(contactSchema.safeParse({ ...validBase, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects unknown service slugs and short messages", () => {
    expect(contactSchema.safeParse({ ...validBase, service: "unknown" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...validBase, message: "Too short" }).success).toBe(false);
  });

  it("normalizes Indian mobile numbers to +91XXXXXXXXXX", () => {
    expect(normalizeIndianMobile("98611 89394")).toBe("+919861189394");
    expect(normalizeIndianMobile("+91-98611-89394")).toBe("+919861189394");
  });
});
