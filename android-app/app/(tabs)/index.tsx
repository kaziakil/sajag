import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SAJAG_COLORS, SAJAG_SPACING } from "@/core/design-system/tokens";
import { MOBILE_DICTIONARY } from "@/core/localisation/i18n";

export default function HomeScreen() {
  const router = useRouter();
  const t = MOBILE_DICTIONARY.bn;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{t.appName}</Text>
      <Text style={styles.tagline}>{t.tagline}</Text>

      <Pressable
        style={styles.primaryButton}
        accessibilityRole="button"
        onPress={() => router.push("/(tabs)/check?mode=message")}
      >
        <Text style={styles.primaryButtonText}>{t.home.checkMessageCta}</Text>
      </Pressable>

      <Pressable
        style={styles.secondaryButton}
        accessibilityRole="button"
        onPress={() => router.push("/(tabs)/check?mode=url")}
      >
        <Text style={styles.secondaryButtonText}>{t.home.checkUrlCta}</Text>
      </Pressable>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>{t.home.shareGuideTitle}</Text>
        <Text style={styles.cardBody}>{t.home.shareGuideBody}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>{t.home.recentAlertsTitle}</Text>
        <Text style={styles.cardBody}>{t.home.safetyReminder}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: SAJAG_COLORS.background },
  content: { padding: SAJAG_SPACING.md, gap: SAJAG_SPACING.md },
  title: { fontSize: 24, fontWeight: "700", color: SAJAG_COLORS.textPrimary },
  tagline: { fontSize: 16, color: SAJAG_COLORS.textSecondary },
  primaryButton: {
    minHeight: SAJAG_SPACING.minTouchTargetDp,
    backgroundColor: SAJAG_COLORS.primary,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: SAJAG_SPACING.md,
  },
  primaryButtonText: { color: SAJAG_COLORS.primaryText, fontSize: 16, fontWeight: "600" },
  secondaryButton: {
    minHeight: SAJAG_SPACING.minTouchTargetDp,
    backgroundColor: SAJAG_COLORS.surface,
    borderWidth: 1,
    borderColor: SAJAG_COLORS.primary,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: SAJAG_SPACING.md,
  },
  secondaryButtonText: { color: SAJAG_COLORS.primary, fontSize: 16, fontWeight: "600" },
  card: {
    backgroundColor: SAJAG_COLORS.surface,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: SAJAG_COLORS.border,
    padding: SAJAG_SPACING.md,
    gap: SAJAG_SPACING.xs,
  },
  cardTitle: { fontSize: 17, fontWeight: "600", color: SAJAG_COLORS.textPrimary },
  cardBody: { fontSize: 15, color: SAJAG_COLORS.textSecondary, lineHeight: 22 },
});
