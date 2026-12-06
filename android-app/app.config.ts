import type { ExpoConfig } from "expo/config";

const API_BASE_URL =
  process.env.EXPO_PUBLIC_SAJAG_API_URL ?? "https://sajag.org.bd";

const config: ExpoConfig = {
  name: "SAJAG (সজাগ)",
  slug: "sajag-android",
  version: "1.0.0",
  orientation: "portrait",
  scheme: "sajag",
  userInterfaceStyle: "automatic",
  platforms: ["android"],
  android: {
    package: "bd.org.sajag.app",
    versionCode: 1,
    allowBackup: false,
    permissions: [
      "android.permission.INTERNET",
      "android.permission.POST_NOTIFICATIONS",
    ],
    blockedPermissions: [
      "android.permission.READ_SMS",
      "android.permission.RECEIVE_SMS",
      "android.permission.READ_CONTACTS",
      "android.permission.READ_CALL_LOG",
      "android.permission.ACCESS_FINE_LOCATION",
      "android.permission.ACCESS_COARSE_LOCATION",
      "android.permission.RECORD_AUDIO",
      "android.permission.CAMERA",
    ],
    intentFilters: [
      {
        action: "VIEW",
        autoVerify: true,
        data: [
          {
            scheme: "https",
            host: "sajag.org.bd",
            pathPrefix: "/results/",
          },
          {
            scheme: "https",
            host: "sajag.org.bd",
            pathPrefix: "/intelligence/",
          },
        ],
        category: ["BROWSABLE", "DEFAULT"],
      },
    ],
  },
  plugins: [
    "expo-router",
    "expo-secure-store",
    "./plugins/withSajagShareIntent.js",
  ],
  extra: {
    apiBaseUrl: API_BASE_URL,
  },
};

export default config;
