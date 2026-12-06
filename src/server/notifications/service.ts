import "server-only";

import { parseServerEnv } from "@/config/env";
import { logEvent } from "@/server/logging/logger";

export type NotificationTemplateType =
  | "report_received"
  | "report_status_changed"
  | "additional_info_requested"
  | "account_security_event";

export interface SendNotificationParams {
  toEmail: string;
  template: NotificationTemplateType;
  referenceId: string;
  statusLabel?: string;
  userOptedIn?: boolean;
}

export interface NotificationDeliveryResult {
  delivered: boolean;
  mode:
    | "resend"
    | "unconfigured_skipped"
    | "unsubscribed_skipped"
    | "delivery_failed";
  messageId?: string;
}

function buildSafeSubjectAndText(params: SendNotificationParams): {
  subject: string;
  text: string;
} {
  switch (params.template) {
    case "report_received":
      return {
        subject: "SAJAG: Your scam report has been received",
        text: `Thank you. Your report (${params.referenceId}) is queued for moderation review. No sensitive message contents are included in this email.`,
      };
    case "report_status_changed":
      return {
        subject: "SAJAG: Update on your scam report",
        text: `Your report (${params.referenceId}) status is now: ${params.statusLabel ?? "updated"}. Visit your SAJAG dashboard for details.`,
      };
    case "additional_info_requested":
      return {
        subject: "SAJAG: Additional context requested for your report",
        text: `Moderators requested non-sensitive context for report (${params.referenceId}). Never reply with OTPs, PINs, or passwords.`,
      };
    case "account_security_event":
      return {
        subject: "SAJAG: Account security notification",
        text: `A security event (${params.statusLabel ?? "session_update"}) occurred on your account (ref: ${params.referenceId}).`,
      };
  }
}

/**
 * Privacy-safe transactional notification sender via Resend.
 * Never includes raw message text, URLs, OTPs, or PINs; degrades gracefully when unconfigured.
 */
export async function sendSafeNotificationEmail(
  params: SendNotificationParams,
): Promise<NotificationDeliveryResult> {
  if (
    params.template !== "account_security_event" &&
    params.userOptedIn === false
  ) {
    return { delivered: false, mode: "unsubscribed_skipped" };
  }

  const env = parseServerEnv();
  if (!env.RESEND_API_KEY) {
    return { delivered: false, mode: "unconfigured_skipped" };
  }

  const { subject, text } = buildSafeSubjectAndText(params);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "SAJAG Notifications <noreply@sajag.org.bd>",
        to: [params.toEmail],
        subject,
        text,
      }),
      cache: "no-store",
    });

    if (!res.ok) {
      logEvent("warn", "Resend notification returned non-OK status", {
        template: params.template,
        status: res.status,
      });
      return { delivered: false, mode: "delivery_failed" };
    }

    const body = (await res.json()) as { id?: string };
    return {
      delivered: true,
      mode: "resend",
      messageId: body.id,
    };
  } catch {
    logEvent("warn", "Resend notification request failed", {
      template: params.template,
    });
    return { delivered: false, mode: "delivery_failed" };
  }
}
