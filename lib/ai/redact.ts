/**
 * Strips personal data from user text before it is sent to the model.
 * The assistant only needs parking questions, never who is asking.
 */

const EMAIL = /[\p{L}\p{N}._%+-]+@[\p{L}\p{N}.-]+\.[\p{L}]{2,}/gu;
// Turkish phone numbers: +90 5xx xxx xx xx, 05xx..., 5xx...
const PHONE = /(?:\+?90[\s-]?)?\(?0?5\d{2}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}/g;
// Turkish licence plates: province code 01-81, 1-3 letters, 2-4 digits ("34 ABC 123", "34abc123").
// Spaced forms need upper-case letters so phrases like "30 dk 15" are left alone.
const PLATE =
  /\b(?:0[1-9]|[1-7]\d|8[01])(?:\s?[A-ZÇĞİÖŞÜ]{1,3}\s?\d{2,4}|[a-zçğıöşü]{1,3}\d{2,4})\b/g;

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function redactPersonalData(text: string, knownNames: string[] = []): string {
  let result = text
    .replace(EMAIL, "[e-posta]")
    .replace(PHONE, "[telefon]")
    .replace(PLATE, "[plaka]");

  for (const name of knownNames) {
    for (const part of name.split(/\s+/)) {
      if (part.length >= 3) {
        result = result.replace(
          new RegExp(`(?<![\\p{L}])${escapeRegExp(part)}(?![\\p{L}])`, "giu"),
          "[ad]"
        );
      }
    }
  }

  return result;
}
