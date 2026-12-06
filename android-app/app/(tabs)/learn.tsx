import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SAJAG_COLORS, SAJAG_SPACING } from "@/core/design-system/tokens";
import { SajagApiClient, type AwarenessPayload } from "@/core/networking/api-client";
import {
  readPublicOfflineCache,
  writePublicOfflineCache,
} from "@/core/storage/offline-cache";

const apiClient = new SajagApiClient();

export default function LearnScreen() {
  const [payload, setPayload] = useState<AwarenessPayload | null>(null);
  const [offlineNotice, setOfflineNotice] = useState(false);

  useEffect(() => {
    apiClient
      .getPublishedAwareness()
      .then((res) => {
        setPayload(res);
        writePublicOfflineCache("public:awareness", res);
      })
      .catch(() => {
        const cached = readPublicOfflineCache<AwarenessPayload>("public:awareness");
        if (cached) {
          setPayload(cached.data);
          setOfflineNotice(true);
        }
      });
  }, []);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {offlineNotice ? (
        <Text style={styles.offline}>Offline mode — cached awareness guides</Text>
      ) : null}
      {(payload?.articles ?? []).map((art) => (
        <View key={art.id} style={styles.card}>
          <Text style={styles.title}>{art.titleBn || art.titleEn}</Text>
          <Text style={styles.meta}>{art.category}</Text>
          <Text style={styles.body}>{art.summaryBn || art.summaryEn}</Text>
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
