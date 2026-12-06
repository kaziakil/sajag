import "server-only";

import { randomUUID } from "node:crypto";
import { redactSensitiveTokens } from "@/lib/security/pii-redactor";
import { AppError } from "@/server/errors/app-error";

export type PartnerScope =
  "check:message" | "check:url" | "intel:read" | "intel:contribute";

export interface SandboxPartnerOrg {
  partnerId: string;
  name: string;
  environment: "sandbox";
  status: "active" | "suspended";
  scopes: PartnerScope[];
  reliabilityScore: "provisional" | "established";
}

export interface SandboxPartnerCredential {
  keyId: string;
  partnerId: string;
  tokenHash: string;
  status: "active" | "revoked" | "expired";
  expiresAt: string;
}

export interface PartnerContributionRecord {
  contributionId: string;
  partnerId: string;
  indicatorType: "url" | "domain" | "phone_pattern" | "message_pattern";
  indicatorValue: string;
  redactedCount: number;
  provenanceNote: string;
  status: "candidate";
  createdAt: string;
}

const partnerOrgs = new Map<string, SandboxPartnerOrg>();
const partnerCreds = new Map<string, SandboxPartnerCredential>();
const contributionStore: PartnerContributionRecord[] = [];

export function registerSandboxPartner(
  org: SandboxPartnerOrg,
  rawToken: string,
) {
  if (org.environment !== "sandbox") {
    throw new AppError(
      "VALIDATION_ERROR",
      "Only sandbox partners are permitted.",
      400,
    );
  }
  partnerOrgs.set(org.partnerId, org);
  partnerCreds.set(rawToken, {
    keyId: randomUUID(),
    partnerId: org.partnerId,
    tokenHash: `sha256:${rawToken.slice(0, 8)}`,
    status: "active",
    expiresAt: new Date(Date.now() + 86_400_000).toISOString(),
  });
}

export function revokeSandboxCredential(rawToken: string) {
  const cred = partnerCreds.get(rawToken);
  if (cred) {
    cred.status = "revoked";
  }
}

export function authenticateSandboxPartner(
  rawToken: string | null,
  requiredScope: PartnerScope,
): SandboxPartnerOrg {
  if (!rawToken) {
    throw new AppError(
      "AUTHENTICATION_ERROR",
      "Missing partner credential.",
      401,
    );
  }
  const cred = partnerCreds.get(rawToken);
  if (!cred || cred.status === "revoked") {
    throw new AppError(
      "AUTHENTICATION_ERROR",
      "Invalid or revoked partner credential.",
      401,
    );
  }
  if (cred.status === "expired" || Date.parse(cred.expiresAt) <= Date.now()) {
    throw new AppError(
      "AUTHENTICATION_ERROR",
      "Expired partner credential.",
      401,
    );
  }
  const org = partnerOrgs.get(cred.partnerId);
  if (!org || org.status !== "active") {
    throw new AppError(
      "AUTHORISATION_ERROR",
      "Partner organisation is not active.",
      403,
    );
  }
  if (!org.scopes.includes(requiredScope)) {
    throw new AppError(
      "AUTHORISATION_ERROR",
      `Partner lacks required scope: ${requiredScope}.`,
      403,
    );
  }
  return org;
}

export function submitPartnerContribution(params: {
  rawToken: string | null;
  indicatorType: PartnerContributionRecord["indicatorType"];
  indicatorValue: string;
  provenanceNote: string;
}): PartnerContributionRecord {
  const org = authenticateSandboxPartner(params.rawToken, "intel:contribute");

  if (!params.provenanceNote || params.provenanceNote.trim().length < 10) {
    throw new AppError(
      "VALIDATION_ERROR",
      "Partner contribution requires verifiable provenance metadata.",
      400,
    );
  }

  const redacted = redactSensitiveTokens(params.indicatorValue.trim());
  const duplicate = contributionStore.find(
    (c) =>
      c.partnerId === org.partnerId &&
      c.indicatorType === params.indicatorType &&
      c.indicatorValue === redacted.redactedText,
  );
  if (duplicate) {
    return duplicate;
  }

  const record: PartnerContributionRecord = {
    contributionId: randomUUID(),
    partnerId: org.partnerId,
    indicatorType: params.indicatorType,
    indicatorValue: redacted.redactedText,
    redactedCount: redacted.redactedCount,
    provenanceNote: params.provenanceNote.trim(),
    status: "candidate", // Never auto-published
    createdAt: new Date().toISOString(),
  };
  contributionStore.push(record);
  return record;
}

export function listPartnerContributionsForOrg(
  rawToken: string | null,
  targetPartnerId: string,
): PartnerContributionRecord[] {
  const org = authenticateSandboxPartner(rawToken, "intel:read");
  if (org.partnerId !== targetPartnerId) {
    throw new AppError(
      "AUTHORISATION_ERROR",
      "Cross-partner record access is strictly prohibited.",
      403,
    );
  }
  return contributionStore.filter((c) => c.partnerId === org.partnerId);
}

export function resetPartnerSandboxForTests() {
  partnerOrgs.clear();
  partnerCreds.clear();
  contributionStore.length = 0;
}
