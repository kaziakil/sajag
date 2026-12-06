import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SAJAG_COLORS, SAJAG_SPACING } from "@/core/design-system/tokens";
import { MOBILE_DICTIONARY } from "@/core/localisation/i18n";
import { SajagApiClient } from "@/core/networking/api-client";
import { getStoredSessionToken } from "@/core/security/secure-session";

const apiClient = new SajagApiClient();

export default function AccountScreen() {
  const t = MOBILE_DICTIONARY.bn;
  const [signedIn, setSignedIn] = useState(false);
  const [counts, setCounts] = useState<{
    history: number;
    reports: number;
    saved: number;
    unreadNotifications: number;
  } | null>(null);

  useEffect(() => {
    getStoredSessionToken().then((token) => {
      if (!token) return;
      setSignedIn(true);
      apiClient
        .getDashboardOverview()
        .then((res) => setCounts(res.counts))
        .catch(() => setCounts(null));
    });
  }, []);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.title}>{t.nav.account}</Text>
        <Text style={styles.body}>
          {signedIn
            ? "সাইন ইন সম্পন্ন — আপনার ব্যক্তিগত ড্যাশবোর্ড সক্রিয় রয়েছে।"
            : t.errors.unauthenticated}
        </Text>
      </View>

      {counts ? (
        <View style={styles.card}>
          <Text style={styles.body}>History: {counts.history}</Text>
          <Text style={styles.body}>Reports: {counts.reports}</Text>
          <Text style={styles.body}>Saved Guides: {counts.saved}</Text>
          <Text style={styles.body}>Unread Alerts: {counts.unreadNotifications}</Text>
        </View>
      ) : null}

      <View style={styles.card}>
        <Text style={styles.title}>Privacy & Permissions</Text>
        <Text style={styles.body}>
          SAJAG never requests SMS, Call Log, Contacts, or Accessibility surveillance permissions. All checks are user-initiated.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: SAJAG_COLORS.background },
  content: { padding: SAJAG_SPACING.md, gap: SAJAG_SPACING.md },
  card: {
    backgroundColor: SAJAG_COLORS.surface,
    borderWidth: 1,
    borderColor: SAJAG_COLORS.border,
    borderRadius: 10,
    padding: SAJAG_SPACING.md,
    gap: 6,
  },
  title: { fontSize: 17, fontWeight: "700", color: SAJAG_COLORS.textPrimary },
  body: { fontSize: 14, color: SAJAG_COLORS.textSecondary, lineHeight: 20 },
});
