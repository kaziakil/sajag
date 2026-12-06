import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput } from "react-native";
import { SAJAG_COLORS, SAJAG_SPACING } from "@/core/design-system/tokens";
import { SajagApiClient } from "@/core/networking/api-client";

const apiClient = new SajagApiClient();

export default function ReportScreen() {
  const params = useLocalSearchParams<{ analysisRefId?: string }>();
  const [description, setDescription] = useState("");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function submit() {
    if (description.trim().length < 10) {
      setStatusMsg("Please enter at least 10 characters.");
      return;
    }
    setSubmitting(true);
    setStatusMsg(null);
    try {
      const res = await apiClient.submitReport({
        category: "mfs_impersonation",
        channel: "sms",
        description: description.trim(),
        analysisRefId: params.analysisRefId,
        consentModeration: true,
      });
      setStatusMsg(`Submitted for moderation (${res.reportId}).`);
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : "Failed to submit report.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Report Suspicious Activity</Text>
      <TextInput
        multiline
        value={description}
        onChangeText={setDescription}
        placeholder="Describe what happened without sharing your OTP or PIN..."
        style={styles.input}
      />
      {statusMsg ? <Text style={styles.status}>{statusMsg}</Text> : null}
      <Pressable style={styles.button} disabled={submitting} onPress={submit}>
        <Text style={styles.buttonText}>Submit Report for Review</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: SAJAG_COLORS.background },
  content: { padding: SAJAG_SPACING.md, gap: SAJAG_SPACING.md },
  title: { fontSize: 18, fontWeight: "700", color: SAJAG_COLORS.textPrimary },
  input: {
    minHeight: 120,
    backgroundColor: SAJAG_COLORS.surface,
    borderWidth: 1,
    borderColor: SAJAG_COLORS.border,
    borderRadius: 8,
    padding: SAJAG_SPACING.sm,
    textAlignVertical: "top",
  },
  status: { fontSize: 14, color: SAJAG_COLORS.primary, fontWeight: "600" },
  button: {
    minHeight: SAJAG_SPACING.minTouchTargetDp,
    borderRadius: 10,
    backgroundColor: SAJAG_COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: { color: SAJAG_COLORS.primaryText, fontSize: 16, fontWeight: "600" },
});
