import { Tabs } from "expo-router";
import { SAJAG_COLORS } from "@/core/design-system/tokens";
import { MOBILE_DICTIONARY } from "@/core/localisation/i18n";

export default function TabsLayout() {
  const t = MOBILE_DICTIONARY.bn;
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: SAJAG_COLORS.primary,
        tabBarInactiveTintColor: SAJAG_COLORS.textSecondary,
        tabBarStyle: { minHeight: 60, paddingBottom: 6, paddingTop: 6 },
      }}
    >
      <Tabs.Screen name="index" options={{ title: t.nav.home }} />
      <Tabs.Screen name="check" options={{ title: t.nav.check }} />
      <Tabs.Screen name="alerts" options={{ title: t.nav.alerts }} />
      <Tabs.Screen name="learn" options={{ title: t.nav.learn }} />
      <Tabs.Screen name="account" options={{ title: t.nav.account }} />
    </Tabs>
  );
}
