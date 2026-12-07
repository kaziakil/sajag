import { notFound } from "next/navigation";
import { Search } from "lucide-react";
import { SajagLogoMark } from "@/components/layout/sajag-logo";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";

export const dynamic = "force-dynamic";

const TOKEN_SWATCHES = [
  { name: "Primary Ink Navy", varName: "--primary", hex: "#0F2438" },
  { name: "Restrained Teal", varName: "--secondary", hex: "#0D6E66" },
  { name: "Editorial Canvas", varName: "--background", hex: "#FAF9F6" },
  { name: "Muted Band", varName: "--surface-muted", hex: "#F2F0EB" },
  { name: "Elevated Surface", varName: "--surface", hex: "#FFFFFF" },
  { name: "Border Hairline", varName: "--border", hex: "#D6D3CD" },
  { name: "Verdict Scam", varName: "--verdict-scam-border", hex: "#DC2626" },
  {
    name: "Verdict Suspicious",
    varName: "--verdict-suspicious-border",
    hex: "#D97706",
  },
] as const;

export default function DesignSystemShowcasePage() {
  if (
    process.env.NODE_ENV === "production" &&
    process.env.VERCEL_ENV !== "preview"
  ) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6">
      <header className="space-y-2 border-b border-border-muted pb-6">
        <div className="flex items-center gap-3">
          <SajagLogoMark className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            SAJAG Design System Showcase
          </h1>
        </div>
        <p className="text-sm text-text-secondary">
          Stage 1 Foundation — Sophisticated Digital Trust. Internal development
          &amp; preview reference only.
        </p>
      </header>

      <section aria-labelledby="tokens-heading" className="space-y-4">
        <h2
          id="tokens-heading"
          className="text-xl font-bold tracking-tight text-primary"
        >
          Colour &amp; Surface Tokens
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {TOKEN_SWATCHES.map((swatch) => (
            <Card key={swatch.name}>
              <CardContent className="space-y-2 p-4">
                <div
                  className="h-10 w-full rounded-md border border-border"
                  style={{ backgroundColor: swatch.hex }}
                />
                <div className="text-sm font-medium">{swatch.name}</div>
                <div className="font-mono text-xs text-muted-foreground">
                  {swatch.varName} ({swatch.hex})
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="typography-heading" className="space-y-4">
        <h2
          id="typography-heading"
          className="text-xl font-bold tracking-tight text-primary"
        >
          Typography &amp; Bangla Rendering
        </h2>
        <Card>
          <CardContent className="space-y-4 p-6">
            <p className="text-3xl font-bold tracking-tight text-primary">
              প্রতারণা কি না নিশ্চিত নন? পদক্ষেপ নেওয়ার আগে যাচাই করুন।
            </p>
            <p className="text-xl font-semibold text-foreground">
              সন্দেহজনক বার্তা যাচাই করুন
            </p>
            <p className="max-w-2xl text-base leading-relaxed text-foreground">
              আপনার PIN বা OTP কারও সঙ্গে শেয়ার করবেন না। এই লিংকটি যাচাই করার
              আগে সতর্ক থাকুন।
            </p>
            <p className="text-sm text-text-secondary">
              No red flags found — এই ফলাফলটি নিরাপত্তার নিশ্চয়তা নয়।
            </p>
            <p className="font-mono text-xs text-muted-foreground">
              GET /api/v1/health/ready -&gt; 200 OK
            </p>
          </CardContent>
        </Card>
      </section>

      <section aria-labelledby="components-heading" className="space-y-4">
        <h2
          id="components-heading"
          className="text-xl font-bold tracking-tight text-primary"
        >
          Buttons, Verdicts &amp; Alerts
        </h2>
        <Card>
          <CardHeader>
            <h3 className="text-base font-semibold">Interactive Controls</h3>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="default">Primary Action</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="link">Link Action</Button>
              <Button variant="outline" size="icon" aria-label="Search">
                <Search />
              </Button>
              <Button loading>Saving</Button>
              <Button disabled>Disabled</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="scam">Likely scam</Badge>
              <Badge variant="suspicious">Suspicious</Badge>
              <Badge variant="clear">No red flags found</Badge>
              <Badge variant="unknown">Can&apos;t tell</Badge>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <Alert variant="info">
                Informational notice: Never share your PIN or OTP.
              </Alert>
              <Alert variant="warning">
                Warning: Absence of red flags is not a guarantee of safety.
              </Alert>
              <Alert variant="success">
                Success: Report received for moderation review.
              </Alert>
              <Alert variant="danger">
                Error: Unable to process invalid or private local URLs.
              </Alert>
            </div>
          </CardContent>
        </Card>
      </section>

      <section aria-labelledby="surfaces-heading" className="space-y-4">
        <h2
          id="surfaces-heading"
          className="text-xl font-bold tracking-tight text-primary"
        >
          Card &amp; Surface Variants
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card variant="default">
            <CardContent className="p-5">
              <p className="font-semibold">Default Surface</p>
              <p className="text-xs text-text-secondary">
                Standard content &amp; form panel
              </p>
            </CardContent>
          </Card>
          <Card variant="elevated">
            <CardContent className="p-5">
              <p className="font-semibold">Elevated Surface</p>
              <p className="text-xs text-text-secondary">
                High-emphasis workbench &amp; modals
              </p>
            </CardContent>
          </Card>
          <Card variant="muted">
            <CardContent className="p-5">
              <p className="font-semibold">Muted Surface</p>
              <p className="text-xs text-text-secondary">
                Secondary grouping &amp; sidebars
              </p>
            </CardContent>
          </Card>
          <Card variant="inset" interactive>
            <CardContent className="p-5">
              <p className="font-semibold">Interactive Inset</p>
              <p className="text-xs text-text-secondary">
                Actionable list items &amp; cards
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section aria-labelledby="forms-heading" className="space-y-4">
        <h2
          id="forms-heading"
          className="text-xl font-bold tracking-tight text-primary"
        >
          Form Controls &amp; Feedback States
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardContent className="space-y-4 p-6">
              <div className="space-y-1.5">
                <Label htmlFor="ds-input">Suspicious URL</Label>
                <Input id="ds-input" placeholder="https://example.com" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="ds-select">Scam Category</Label>
                <Select id="ds-select" defaultValue="mfs">
                  <option value="mfs">bKash / Nagad / Rocket</option>
                  <option value="bank">Bank / Card</option>
                  <option value="job">Job / Recruitment</option>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="ds-textarea">Suspicious Message</Label>
                <Textarea
                  id="ds-textarea"
                  placeholder="Paste SMS or chat text without PIN/OTP..."
                />
              </div>
            </CardContent>
          </Card>
          <div className="space-y-4">
            <Skeleton className="h-16 w-full" />
            <EmptyState
              title="No reports yet"
              description="Submitted reports appear here after PII redaction."
            />
            <ErrorState
              title="Validation error"
              description="Enter at least 10 characters before submitting."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
