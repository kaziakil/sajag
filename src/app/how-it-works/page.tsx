import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "How SAJAG Works — সজাগ",
  description:
    "Learn how SAJAG evaluates suspicious messages and links, explains risk signals, and states automated detection limitations.",
};

const STEPS = [
  {
    step: "1. Submit a message or link",
    bn: "সন্দেহজনক মেসেজ বা লিংক জমা দিন",
    detail:
      "Paste a suspicious SMS, chat message, or URL. Never submit your PIN, OTP, or account password.",
  },
  {
    step: "2. Input preprocessing & redaction",
    bn: "সংবেদনশীল তথ্য সুরক্ষা ও বিশ্লেষণ প্রস্তুতি",
    detail:
      "SAJAG normalises Bangla, Banglish, and English text and redacts detected OTP/PIN patterns before analysis.",
  },
  {
    step: "3. Risk-signal & evidence evaluation",
    bn: "ঝুঁকির সংকেত ও প্রমাণ যাচাই",
    detail:
      "Automated heuristics, URL structure checks, and verified threat-intelligence indicators are evaluated together.",
  },
  {
    step: "4. Four-verdict explanation & next steps",
    bn: "চারটি স্পষ্ট ফলাফল ও পরবর্তী করণীয়",
    detail:
      "SAJAG returns Likely scam, Suspicious, No red flags found, or Can't tell — with practical protective steps.",
  },
] as const;

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6">
      <header className="space-y-3">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          How SAJAG Works (সজাগ কীভাবে কাজ করে)
        </h1>
        <p className="text-base text-text-secondary">
          Before you send money or share a code, check it here. SAJAG helps you
          spot warning signs in suspicious messages and links.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        {STEPS.map((item) => (
          <Card key={item.step}>
            <CardHeader>
              <h2 className="text-base font-semibold text-foreground">
                {item.step}
              </h2>
              <p className="text-xs font-medium text-secondary">{item.bn}</p>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-text-secondary">{item.detail}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold">
            Important Limitations (সীমাবদ্ধতা)
          </h2>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-text-secondary">
          <p>
            SAJAG does not have access to private bank, Mobile Financial Service
            (MFS), or telecom systems and cannot independently verify every
            organisation or phone number.
          </p>
          <p>
            A &ldquo;No red flags found&rdquo; result means available checks did
            not detect known indicators — it is never a guarantee of safety.
          </p>
          <div className="flex flex-wrap gap-4 pt-3 text-sm font-medium">
            <Link href="/check/message" className="text-primary underline">
              Check a message
            </Link>
            <Link href="/check/url" className="text-primary underline">
              Check a link
            </Link>
            <Link href="/help" className="text-primary underline">
              Help &amp; Guidance
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
