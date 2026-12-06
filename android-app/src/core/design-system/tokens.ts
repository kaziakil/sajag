export type VerdictCategory =
  | "likely_scam"
  | "suspicious"
  | "no_red_flags_found"
  | "cant_tell";

export const SAJAG_COLORS = {
  background: "#F8FAFC",
  surface: "#FFFFFF",
  surfaceMuted: "#F1F5F9",
  border: "#CBD5E1",
  textPrimary: "#0F172A",
  textSecondary: "#475569",
  primary: "#0F766E",
  primaryText: "#FFFFFF",
  verdicts: {
    likely_scam: {
      bg: "#FEF2F2",
      border: "#DC2626",
      text: "#991B1B",
      icon: "alert-octagon",
    },
    suspicious: {
      bg: "#FFFBEB",
      border: "#D97706",
      text: "#92400E",
      icon: "alert-triangle",
    },
    no_red_flags_found: {
      bg: "#F0FDF4",
      border: "#16A34A",
      text: "#166534",
      icon: "shield-check",
    },
    cant_tell: {
      bg: "#F1F5F9",
      border: "#64748B",
      text: "#334155",
      icon: "help-circle",
    },
  },
} as const;

export const SAJAG_SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  minTouchTargetDp: 48,
} as const;

export const SAJAG_TYPOGRAPHY = {
  bengaliPrimary: "NotoSansBengali_400Regular",
  bengaliBold: "NotoSansBengali_700Bold",
  latinPrimary: "Inter_400Regular",
  bodySize: 16,
  titleSize: 22,
  headingSize: 18,
} as const;
