import { z } from "zod";
import { ENV } from "@/core/config/env";

export function isPrivateOrLocalHostname(hostname: string): boolean {
  const host = hostname.toLowerCase();
  return (
    host === "localhost" ||
    host.endsWith(".local") ||
    host.startsWith("127.") ||
    host.startsWith("10.") ||
    host.startsWith("192.168.") ||
    host.startsWith("169.254.") ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(host) ||
    host === "::1"
  );
}

export const mobileMessageSchema = z.object({
  text: z
    .string()
    .trim()
    .min(ENV.minMessageLength, "MESSAGE_TOO_SHORT")
    .max(ENV.maxMessageLength, "MESSAGE_TOO_LONG"),
});

export const mobileUrlSchema = z
  .string()
  .trim()
  .min(1, "URL_EMPTY")
  .max(ENV.maxUrlLength, "URL_TOO_LONG")
  .refine((val) => !/^(javascript|file|ftp|data|intent):/i.test(val), {
    message: "URL_UNSUPPORTED_SCHEME",
  })
  .transform((val) => (/^https?:\/\//i.test(val) ? val : `https://${val}`))
  .refine(
    (val) => {
      try {
        const parsed = new URL(val);
        return (
          (parsed.protocol === "http:" || parsed.protocol === "https:") &&
          parsed.hostname.includes(".") &&
          !isPrivateOrLocalHostname(parsed.hostname)
        );
      } catch {
        return false;
      }
    },
    { message: "URL_INVALID_OR_PRIVATE" },
  );

/**
 * Checks whether user-entered or shared text appears to contain an OTP/PIN/password
 * so the UI can show an extra pre-submission privacy warning.
 */
export function containsLikelySecretToken(text: string): boolean {
  const hasKeyword =
    /\b(otp|pin|password)\b/i.test(text) || /(পিন|ওটিপি|পাসওয়ার্ড)/.test(text);
  return hasKeyword && /\b\d{4,8}\b/.test(text);
}

export interface IncomingAndroidShare {
  action: "android.intent.action.SEND" | "android.intent.action.SEND_MULTIPLE" | string;
  mimeType?: string;
  text?: string | null;
  texts?: string[] | null;
}

export interface ParsedShareDraft {
  accepted: boolean;
  reason?: "UNSUPPORTED_ACTION" | "UNSUPPORTED_MIME" | "EMPTY_PAYLOAD" | "PAYLOAD_TOO_LARGE";
  detectedKind: "url" | "message_with_url" | "message";
  draftText: string;
  extractedUrls: string[];
  requiresExplicitConfirmation: true;
}

const URL_EXTRACT_REGEX = /https?:\/\/[^\s<>"{}|\\^`[\]]+/gi;

/**
 * Validates incoming Android Share-to-Check intent payloads.
 * Always sets `requiresExplicitConfirmation: true` so nothing is auto-submitted.
 */
export function parseIncomingShareIntent(
  intent: IncomingAndroidShare,
): ParsedShareDraft {
  if (
    intent.action !== "android.intent.action.SEND" &&
    intent.action !== "android.intent.action.SEND_MULTIPLE"
  ) {
    return {
      accepted: false,
      reason: "UNSUPPORTED_ACTION",
      detectedKind: "message",
      draftText: "",
      extractedUrls: [],
      requiresExplicitConfirmation: true,
    };
  }

  if (intent.mimeType && !intent.mimeType.startsWith("text/")) {
    return {
      accepted: false,
      reason: "UNSUPPORTED_MIME",
      detectedKind: "message",
      draftText: "",
      extractedUrls: [],
      requiresExplicitConfirmation: true,
    };
  }

  const combined =
    intent.action === "android.intent.action.SEND_MULTIPLE"
      ? (intent.texts ?? []).filter(Boolean).join("\n").trim()
      : (intent.text ?? "").trim();

  if (!combined) {
    return {
      accepted: false,
      reason: "EMPTY_PAYLOAD",
      detectedKind: "message",
      draftText: "",
      extractedUrls: [],
      requiresExplicitConfirmation: true,
    };
  }

  if (combined.length > ENV.maxSharePayloadLength) {
    return {
      accepted: false,
      reason: "PAYLOAD_TOO_LARGE",
      detectedKind: "message",
      draftText: combined.slice(0, ENV.maxMessageLength),
      extractedUrls: [],
      requiresExplicitConfirmation: true,
    };
  }

  const matches = combined.match(URL_EXTRACT_REGEX) ?? [];
  const isPureUrl =
    matches.length === 1 && matches[0].trim() === combined.trim();

  return {
    accepted: true,
    detectedKind: isPureUrl
      ? "url"
      : matches.length > 0
        ? "message_with_url"
        : "message",
    draftText: combined.slice(0, ENV.maxMessageLength),
    extractedUrls: matches,
    requiresExplicitConfirmation: true,
  };
}
