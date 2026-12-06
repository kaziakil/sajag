import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Help & Guidance — SAJAG (সজাগ)",
  description:
    "How to check suspicious messages and links, understand SAJAG verdicts, and respond if you shared an OTP or PIN.",
};

export default function HelpPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Help &amp; Safety Guidance (সহায়তা ও নির্দেশনা)
        </h1>
        <p className="text-base text-text-secondary">
          Practical guidance for checking suspicious content and acting safely.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <h2 className="text-base font-semibold">
              Checking a Message or Link
            </h2>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-text-secondary">
            <p>
              Use{" "}
              <Link href="/check/message" className="text-primary underline">
                Check Message
              </Link>{" "}
              for suspicious SMS/chat text or{" "}
              <Link href="/check/url" className="text-primary underline">
                Check URL
              </Link>{" "}
              for links before tapping or entering details.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-base font-semibold">Understanding Verdicts</h2>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-text-secondary">
            <p>
              SAJAG reports <strong>Likely scam</strong>,{" "}
              <strong>Suspicious</strong>, <strong>No red flags found</strong>,
              or <strong>Can&apos;t tell</strong>. Even when no red flags are
              found, verify independently before sending money.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-base font-semibold">
              If You Already Shared an OTP or PIN
            </h2>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-text-secondary">
            <p>
              Contact your bank or MFS provider immediately through their
              official helpline or branch to lock your account, change your PIN,
              and follow{" "}
              <Link href="/learn/what-to-do" className="text-primary underline">
                incident response guidance
              </Link>
              .
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-base font-semibold">
              Reporting a Suspected Scam
            </h2>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-text-secondary">
            <p>
              Submit suspicious indicators through{" "}
              <Link href="/report" className="text-primary underline">
                Report Scam
              </Link>
              . Reports are reviewed before affecting public threat
              intelligence; SAJAG cannot recover lost funds.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
