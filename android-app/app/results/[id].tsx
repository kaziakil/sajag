import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SAJAG_COLORS, SAJAG_SPACING } from "@/core/design-system/tokens";
import { MOBILE_DICTIONARY } from "@/core/localisation/i18n";
import {
  type AnalysisAssessmentResponse,
  SajagApiClient,
} from "@/core/networking/api-client";

const apiClient = new SajagApiClient();

export default function ResultScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const t = MOBILE_DICTIONARY.bn;
  const [result, setResult] = useState<AnalysisAssessmentResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    apiClient
      .getResultById(id)
      .then(setResult)
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load result"));
  }, [id]);

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  if (!result) {
    return (
      <View style={styles.container}>
        <Text style={styles.loading}>Loading assessment...</Text>
      </View>
    );
  }

  const verdictStyle = SAJAG_COLORS.verdicts[result.verdict];
  const verdictCopy = t.verdicts[result.verdict];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View
        style={[
          styles.verdictCard,
          { backgroundColor: verdictStyle.bg, borderColor: verdictStyle.border },
        ]}
      >
        <Text style={[styles.verdictLabel, { color: verdictStyle.text }]}>
          {verdictCopy.label}
        </Text>
        <Text style={styles.verdictSummary}>
          {result.explanationBn ?? result.shortExplanation ?? verdictCopy.summary}
        </Text>
      </View>

      {(result.evidence ?? []).map((ev) => (
        <View key={ev.id} style={styles.card}>
          <Text style={styles.cardTitle}>{ev.title}</Text>
          <Text style={styles.cardBody}>{ev.detail}</Text>
        </View>
      ))}

      {(result.recommendedActions ?? []).length > 0 ? (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Recommended Next Steps</Text>
          {result.recommendedActions?.map((action, idx) => (
            <Text key={idx} style={styles.cardBody}>
              • {action}
            </Text>
          ))}
        </View>
      ) : null}

      <Pressable
        style={styles.reportButton}
        onPress={() => router.push(`/report?analysisRefId=${result.analysisId}`)}
      >
        <Text style={styles.reportButtonText}>Report This Scam / প্রতারণা রিপোর্ট করুন</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: SAJAG_COLORS.background },
  content: { padding: SAJAG_SPACING.md, gap: SAJAG_SPACING.md },
  loading: { padding: SAJAG_SPACING.md, fontSize: 16 },
  error: { padding: SAJAG_SPACING.md, fontSize: 16, color: "#B91C1C" },
  verdictCard: { borderWidth: 1.5, borderRadius: 12, padding: SAJAG_SPACING.md, gap: 6 },
  verdictLabel: { fontSize: 20, fontWeight: "700" },
  verdictSummary: { fontSize: 15, color: SAJAG_COLORS.textPrimary, lineHeight: 22 },
  card: {
    backgroundColor: SAJAG_COLORS.surface,
    borderWidth: 1,
    borderColor: SAJAG_COLORS.border,
    borderRadius: 10,
    padding: SAJAG_SPACING.md,
    gap: 4,
  },
  cardTitle: { fontSize: 16, fontWeight: "700", color: SAJAG_COLORS.textPrimary },
  cardBody: { fontSize: 14, color: SAJAG_COLORS.textSecondary, lineHeight: 20 },
  reportButton: {
    minHeight: SAJAG_SPACING.minTouchTargetDp,
    borderRadius: 10,
    backgroundColor: SAJAG_COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  reportButtonText: { color: SAJAG_COLORS.primaryText, fontSize: 15, fontWeight: "600" },
});
