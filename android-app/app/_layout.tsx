import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="results/[id]"
          options={{ headerShown: true, title: "Result / ফলাফল" }}
        />
        <Stack.Screen
          name="report"
          options={{ headerShown: true, title: "Report Scam / প্রতারণা রিপোর্ট" }}
        />
      </Stack>
    </>
  );
}
