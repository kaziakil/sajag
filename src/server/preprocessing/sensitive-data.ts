import type { SensitiveCategory } from "./types";

export interface SensitiveRedactionOutput {
  redactedText: string;
  redactedCount: number;
  categories: SensitiveCategory[];
}

const BENGALI_TO_ASCII_DIGITS: Record<string, string> = {
  "০": "0",
  "১": "1",
  "২": "2",
  "৩": "3",
  "৪": "4",
  "৫": "5",
  "৬": "6",
  "৭": "7",
  "৮": "8",
  "৯": "9",
};

function toAsciiDigitsForMatching(input: string): string {
  return input.replace(/[০-৯]/g, (d) => BENGALI_TO_ASCII_DIGITS[d] ?? d);
}

/**
 * Deterministic sensitive-data detection & redaction engine.
 * Supports Bangla and English terminology/numerals while avoiding false-positive
 * redaction of ordinary prices or shortcodes (e.g., 16247, Tk 350).
 */
export function detectAndRedactSensitiveInfo(
  text: string,
): SensitiveRedactionOutput {
  let redacted = text;
  let redactedCount = 0;
  const categories = new Set<SensitiveCategory>();

  // 1. Password phrases
  redacted = redacted.replace(
    /((?:password|passcode|পাসওয়ার্ড)\s*(?:is|হলো|:|=|\-)?\s*)([^\s,;]{4,32})/gi,
    (_m, prefix: string) => {
      redactedCount += 1;
      categories.add("password");
      return `${prefix}[REDACTED_PASSWORD]`;
    },
  );

  // 2. OTP phrases (Bangla + English digits)
  redacted = redacted.replace(
    /((?:otp|verification\s*code|ওটিপি|কোড)\s*(?:is|হলো|:|=|\-)?\s*)([0-9০-৯]{4,8})/gi,
    (_m, prefix: string) => {
      redactedCount += 1;
      categories.add("otp");
      return `${prefix}[REDACTED_OTP]`;
    },
  );

  // 3. PIN phrases (Bangla + English digits)
  redacted = redacted.replace(
    /((?:pin|পিন)\s*(?:is|নম্বর|হলো|:|=|\-)?\s*)([0-9০-৯]{4,8})/gi,
    (_m, prefix: string) => {
      redactedCount += 1;
      categories.add("pin");
      return `${prefix}[REDACTED_PIN]`;
    },
  );

  // 4. NID (10, 13, 17 digits)
  redacted = redacted.replace(
    /\b([0-9০-৯]{17}|[0-9০-৯]{13}|[0-9০-৯]{10})\b/g,
    (match) => {
      const ascii = toAsciiDigitsForMatching(match);
      // Do not treat 11-digit BD mobile numbers starting with 01 as NID
      if (ascii.length === 11 && ascii.startsWith("01")) return match;
      redactedCount += 1;
      categories.add("nid");
      return "[REDACTED_NID]";
    },
  );

  // 5. Bangladeshi mobile numbers (01[3-9]XXXXXXXX or +8801[3-9]XXXXXXXX)
  redacted = redacted.replace(/(?:\+?88\s?)?01[3-9][0-9]{8}\b/g, () => {
    redactedCount += 1;
    categories.add("phone");
    return "[REDACTED_PHONE]";
  });

  // 6. Email addresses
  redacted = redacted.replace(
    /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
    () => {
      redactedCount += 1;
      categories.add("email");
      return "[REDACTED_EMAIL]";
    },
  );

  return {
    redactedText: redacted,
    redactedCount,
    categories: Array.from(categories),
  };
}
