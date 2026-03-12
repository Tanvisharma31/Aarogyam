import { assertEquals } from "https://deno.land/std@0.168.0/testing/asserts.ts";
import { redactPHI } from "./phiRedaction.ts";

Deno.test("PHI Redacts Names", () => {
    const input = "Patient John Doe is recovering well.";
    const output = redactPHI(input);
    assertEquals(output, "Patient [REDACTED NAME] is recovering well.");
});

Deno.test("PHI Redacts Date of Birth", () => {
    const input = "The patient was born on 05/12/1980.";
    const output = redactPHI(input);
    assertEquals(output, "The patient was born on [REDACTED DOB].");
});

Deno.test("PHI Redacts MRN", () => {
    const input = "Check records for MRN 12345.";
    const output = redactPHI(input);
    assertEquals(output, "Check records for [REDACTED ID].");
});

Deno.test("PHI Redacts Room Numbers", () => {
    const input = "Patient moved to Room 24B.";
    const output = redactPHI(input);
    assertEquals(output, "Patient moved to [REDACTED ID].");
});

Deno.test("PHI Redacts SSN", () => {
    const input = "Info: 123-45-6789";
    const output = redactPHI(input);
    assertEquals(output, "Info: [REDACTED SSN]");
});

Deno.test("Composite Data Redaction", () => {
    const input = "Patient Jane Smith (DOB 11/22/1990) in Rm 404 with MRN-98765 started Heparin.";
    const output = redactPHI(input);
    assertEquals(output, "Patient [REDACTED NAME] (DOB [REDACTED DOB]) in [REDACTED ID] with [REDACTED ID] started Heparin.");
});
