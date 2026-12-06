import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SAJAG_COLORS, SAJAG_SPACING } from "@/core/design-system/tokens";
import { SajagApiClient, type PublicAlertItem } from "@/core/networking/api-client";
import {
  readPublicOfflineCache,
  writePublicOfflineCache,
} from "@/core/storage/offline-cache";

const apiClient = new SajagApiClient();

export default function AlertsScreen() {
  const [alerts, setAlerts] = useState<PublicAlertItem[]>([]);
  const [offlineNotice, setOfflineNotice] = useState(false);

  useEffect(() => {
    apiClient
      .getPublicAlerts()
      .then((res) => {
        setAlerts(res.alerts ?? []);
        writePublicOfflineCache("public:alerts", res.alerts ?? []);
      })
      .catch(() => {
        const cached = readPublicOfflineCache<PublicAlertItem[]>("public:alerts");
        if (cached) {
          setAlerts(cached.data);
          setOfflineNotice(true);
        }
      });
  }, []);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {offlineNotice ? (
        <Text style={styles.offline}>Offline mode — showing cached verified alerts</Text>
      ) : null}
      {alerts.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.title}>{item.titleBn || item.titleEn}</Text>
          <Text style={styles.meta}>
            {item.category} • {item.verificationStatus}
          </Text>
          <Text style={styles.body}>{item.summaryBn || item.summaryEn}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: SAJAG_COLORS.background },
  content: { padding: SAJAG_SPACING.md, gap: SAJAG_SPACING.md },
  offline: { fontSize: 13, color: "#92400E", fontWeight: "600" },
  card: {
    backgroundColor: SAJAG_COLORS.surface,
    borderWidth: 1,
    borderColor: SAJAG_COLORS.border,
    borderRadius: 10,
    padding: SAJAG_SPACING.md,
    gap: 4,
  },
  title: { fontSize: 16, fontWeight: "700", color: SAJAG_COLORS.textPrimary },
  meta: { fontSize: 13, color: SAJAG_COLORS.primary, fontWeight: "600" },
  body: { fontSize: 14, color: SAJAG_COLORS.textSecondary, lineHeight: 20 },
});
