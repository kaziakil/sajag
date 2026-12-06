import type { UnicodeAnomalies } from "./types";

export interface UnicodeNormalisationResult {
  normalisedText: string;
  anomalies: UnicodeAnomalies;
}

/**
 * Counts suspicious or invisible Unicode formatting anomalies and normalises
 * to NFC without stripping meaningful Bangla joiners (ZWJ/ZWNJ), vowel signs,
 * repeated punctuation, or Bangla numerals.
 */
export function normaliseUnicodePreserveSignals(
  raw: string,
): UnicodeNormalisationResult {
  const zeroWidthSpaceCount = (raw.match(/[\u200B\uFEFF]/g) ?? []).length;
  const zwjZwnjCount = (raw.match(/[\u200C\u200D]/g) ?? []).length;
  const nonBreakingSpaceCount = (raw.match(/\u00A0/g) ?? []).length;

  // Replace NBSP with regular space for tokenisation while preserving anomalies count,
  // internal line breaks, ZWJ/ZWNJ for Bangla conjunct integrity, and NFC form.
  const normalisedText = raw
    .replace(/\u00A0/g, " ")
    .normalize("NFC")
    .trim();

  return {
    normalisedText,
    anomalies: {
      zeroWidthSpaceCount,
      zwjZwnjCount,
      nonBreakingSpaceCount,
    },
  };
}
