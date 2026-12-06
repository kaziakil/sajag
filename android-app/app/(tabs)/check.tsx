import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SAJAG_COLORS, SAJAG_SPACING } from "@/core/design-system/tokens";
import { MOBILE_DICTIONARY } from "@/core/localisation/i18n";
import { SajagApiClient } from "@/core/networking/api-client";
import {
  containsLikelySecretToken,
  mobileMessageSchema,
  mobileUrlSchema,
  parseIncomingShareIntent,
} from "@/core/security/validators";

const apiClient = new SajagApiClient();

export default function CheckScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ mode?: string; sharedText?: string }>();
  const t = MOBILE_DICTIONARY.bn;

  const initialShare = params.sharedText
    ? parseIncomingShareIntent({
        action: "android.intent.action.SEND",
        mimeType: "text/plain",
        text: params.sharedText,
      })
    : null;

  const [mode, setMode] = useState<"message" | "url">(
    initialShare?.detectedKind === "url" || params.mode === "url"
      ? "url"
      : "message",
  );
  const [input, setInput] = useState(initialShare?.draftText ?? "");
  const [isShareDraft, setIsShareDraft] = useState(Boolean(initialShare?.accepted));
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const hasLikelySecret = containsLikelySecretToken(input);

  async function handleSubmit() {
    setErrorMsg(null);
    if (mode === "message") {
      const parsed = mobileMessageSchema.safeParse({ text: input });
      if (!parsed.success) {
        setErrorMsg(t.errors.validationFailed);
        return;
      }
      setSubmitting(true);
      try {
        const res = await apiClient.analyzeMessage(parsed.data.text);
        setIsShareDraft(false);
        router.push(`/results/${res.analysisId}`);
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : t.errors.networkTimeout);
      } finally {
        setSubmitting(false);
      }
    } else {
      const parsed = mobileUrlSchema.safeParse(input);
      if (!parsed.success) {
        setErrorMsg(t.errors.validationFailed);
        return;
      }
      setSubmitting(true);
      try {
        const res = await apiClient.analyzeUrl(parsed.data);
        setIsShareDraft(false);
        router.push(`/results/${res.analysisId}`);
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : t.errors.networkTimeout);
      } finally {
        setSubmitting(false);
      }
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.tabs}>
        <Pressable
          style={[styles.tab, mode === "message" && styles.tabActive]}
          onPress={() => setMode("message")}
        >
          <Text style={styles.tabText}>{t.check.messageTab}</Text>
        </Pressable>
        <Pressable
          style={[styles.tab, mode === "url" && styles.tabActive]}
          onPress={() => setMode("url")}
        >
          <Text style={styles.tabText}>{t.check.urlTab}</Text>
        </Pressable>
      </View>

      {isShareDraft ? (
        <View style={styles.shareBanner}>
          <Text style={styles.shareTitle}>{t.check.shareConfirmTitle}</Text>
          <Text style={styles.shareBody}>{t.check.shareConfirmNotice}</Text>
        </View>
      ) : null}

      <TextInput
        multiline={mode === "message"}
        value={input}
        onChangeText={setInput}
        placeholder={
          mode === "message" ? t.check.messagePlaceholder : t.check.urlPlaceholder
        }
        style={styles.input}
        autoCapitalize="none"
      />

      <Text style={styles.warning}>
        {hasLikelySecret ? `⚠️ ${t.check.otpWarning}` : t.check.otpWarning}
      </Text>

      {errorMsg ? <Text style={styles.error}>{errorMsg}</Text> : null}

      <Pressable
        style={styles.submitButton}
        disabled={submitting}
        onPress={handleSubmit}
      >
        <Text style={styles.submitText}>
          {isShareDraft
            ? t.check.confirmAndCheck
            : mode === "message"
              ? t.check.submitMessage
              : t.check.submitUrl}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: SAJAG_COLORS.background },
  content: { padding: SAJAG_SPACING.md, gap: SAJAG_SPACING.md },
  tabs: { flexDirection: "row", gap: SAJAG_SPACING.sm },
  tab: {
    flex: 1,
    minHeight: SAJAG_SPACING.minTouchTargetDp,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: SAJAG_COLORS.border,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: SAJAG_COLORS.surface,
  },
  tabActive: { borderColor: SAJAG_COLORS.primary, backgroundColor: "#CCFBF1" },
  tabText: { fontSize: 15, fontWeight: "600", color: SAJAG_COLORS.textPrimary },
  shareBanner: {
    backgroundColor: "#EFF6FF",
    borderColor: "#3B82F6",
    borderWidth: 1,
    borderRadius: 8,
    padding: SAJAG_SPACING.sm,
  },
  shareTitle: { fontSize: 15, fontWeight: "700", color: "#1E3A8A" },
  shareBody: { fontSize: 14, color: "#1E40AF", marginTop: 4 },
  input: {
    minHeight: 120,
    backgroundColor: SAJAG_COLORS.surface,
    borderWidth: 1,
    borderColor: SAJAG_COLORS.border,
    borderRadius: 8,
    padding: SAJAG_SPACING.sm,
    fontSize: 16,
    textAlignVertical: "top",
  },
  warning: { fontSize: 13, color: SAJAG_COLORS.textSecondary },
  error: { fontSize: 14, color: "#B91C1C", fontWeight: "600" },
  submitButton: {
    minHeight: SAJAG_SPACING.minTouchTargetDp,
    backgroundColor: SAJAG_COLORS.primary,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  submitText: { color: SAJAG_COLORS.primaryText, fontSize: 16, fontWeight: "600" },
});
