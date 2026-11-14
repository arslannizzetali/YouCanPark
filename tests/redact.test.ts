import { describe, expect, it } from "vitest";

import { redactPersonalData } from "@/lib/ai/redact";

describe("redactPersonalData", () => {
  it("masks e-mail, phone, plate and the user's own name", () => {
    const text = "Ben Demo Driver, plakam 34 ABC 123, mail a.b@x.com tel +90 555 010 2026";
    expect(redactPersonalData(text, ["Demo Driver"])).toBe(
      "Ben [ad] [ad], plakam [plaka], mail [e-posta] tel [telefon]"
    );
  });

  it("leaves parking questions untouched", () => {
    const text = "Kadıköy'de 2 saat 30 dk park etmek kaç TL? 90 TL mi?";
    expect(redactPersonalData(text)).toBe(text);
  });
});
