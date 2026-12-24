import { describe, expect, it } from "vitest";
import { fieldErrors, interestSchema } from "@/lib/interest";

const valid = { name: "Test Person", contact: "test@example.org", county: "Bong", pathway: "young", consent: true };
const errorsFor = (patch: Record<string, unknown>) => {
  const r = interestSchema.safeParse({ ...valid, ...patch });
  return r.success ? {} : fieldErrors(r.error);
};

describe("expression of interest rules", () => {
  it("accepts a complete submission by email or phone", () => {
    expect(interestSchema.safeParse(valid).success).toBe(true);
    expect(errorsFor({ contact: "+231 77 000 0000" })).toEqual({});
  });
  it("rejects missing or malformed values with a message per field", () => {
    expect(errorsFor({ name: " " }).name).toBeDefined();
    expect(errorsFor({ contact: "nope" }).contact).toBeDefined();
    expect(errorsFor({ county: "Atlantis" }).county).toBeDefined();
    expect(errorsFor({ pathway: "candidate" }).pathway).toBeDefined();
    expect(errorsFor({ consent: false }).consent).toBeDefined();
    expect(errorsFor({ message: "x".repeat(501) }).message).toBeDefined();
  });
  it("asks institutions to name themselves", () => {
    expect(errorsFor({ pathway: "institution" }).organisation).toBeDefined();
    expect(errorsFor({ pathway: "institution", organisation: "A library" })).toEqual({});
  });
  it("drops fields we do not collect", () => {
    const r = interestSchema.parse({ ...valid, idNumber: "123" });
    expect(r).not.toHaveProperty("idNumber");
  });
});
