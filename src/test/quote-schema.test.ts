import { describe, expect, it } from "vitest";
import { quoteRequestSchema } from "@/lib/quote-schema";

describe("quote request details", () => {
  it("accepts the cleaning services and property types offered in the quote form", () => {
    const result = quoteRequestSchema.safeParse({
      full_name: "Alex Taylor",
      email: "alex@example.com",
      phone: "0414 076 006",
      service_required: "Kitchen & Bathroom Cleaning",
      property_type: "Residential",
      address: "327 Camp Road, Broadmeadows VIC 3047",
      message: "Please contact me about cleaning.",
    });
    expect(result.success).toBe(true);
  });
});