export const ENV = {
  apiBaseUrl:
    process.env.EXPO_PUBLIC_SAJAG_API_URL ?? "https://sajag.org.bd",
  requestTimeoutMs: 15000,
  maxMessageLength: 2000,
  minMessageLength: 10,
  maxUrlLength: 2048,
  maxSharePayloadLength: 4096,
} as const;

export function assertHttpsApiUrl(url: string): string {
  const parsed = new URL(url);
  if (
    parsed.protocol !== "https:" &&
    parsed.hostname !== "localhost" &&
    parsed.hostname !== "10.0.2.2"
  ) {
    throw new Error("SAJAG Android client requires HTTPS for remote APIs.");
  }
  return parsed.toString().replace(/\/$/, "");
}
