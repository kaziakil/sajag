import { notFound } from "next/navigation";
import { SajagLogoMark } from "@/components/layout/sajag-logo";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";

export const dynamic = "force-dynamic";

const TOKEN_SWATCHES = [
  { name: "Primary", varName: "--primary", hex: "#0F2942" },
  { name: "Secondary / Accent", varName: "--secondary", hex: "#0F766E" },
  { name: "Background", varName: "--background", hex: "#F8FAFC" },
  { name: "Surface", varName: "--surface", hex: "#FFFFFF" },
  { name: "Verdict Scam", varName: "--verdict-scam-border", hex: "#DC2626" },
  {
    name: "Verdict Suspicious",
    varName: "--verdict-suspicious-border",
    hex: "#D97706",
  },
  { name: "Verdict Clear", varName: "--verdict-clear-border", hex: "#0F766E" },
  {
    name: "Verdict Unknown",
    varName: "--verdict-unknown-border",
    hex: "#64748B",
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
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-10 sm:px-6">
      <header className="space-y-2 border-b border-border-muted pb-6">
        <div className="flex items-center gap-3">
          <SajagLogoMark className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            SAJAG Design System Showcase
          </h1>
        </div>
        <p className="text-sm text-text-secondary">
          Internal development &amp; preview showcase. Never exposed in public
          production.
        </p>
      </header>

      <section aria-labelledby="tokens-heading" className="space-y-4">
        <h2 id="tokens-heading" className="text-xl font-semibold">
          Colour &amp; Verdict Tokens
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {TOKEN_SWATCHES.map((swatch) => (
            <Card key={swatch.name}>
              <CardContent className="space-y-2 p-4 pt-4">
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
        <h2 id="typography-heading" className="text-xl font-semibold">
          Typography &amp; Bangla Rendering
        </h2>
        <Card>
          <CardContent className="space-y-3 p-6 pt-6">
            <p className="text-xl font-semibold">সন্দেহজনক বার্তা যাচাই করুন</p>
            <p className="text-base">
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
        <h2 id="components-heading" className="text-xl font-semibold">
          Buttons, Badges &amp; Alerts
        </h2>
        <Card>
          <CardHeader>
            <h3 className="text-base font-medium">Interactive Controls</h3>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-wrap gap-3">
              <Button variant="default">Primary Action</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button disabled>Disabled</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="scam">Likely scam</Badge>
              <Badge variant="suspicious">Suspicious</Badge>
              <Badge variant="clear">No red flags found</Badge>
              <Badge variant="unknown">Can&apos;t tell</Badge>
            </div>
            <div className="space-y-3">
              <Alert variant="warning">
                আপনার PIN বা OTP কারও সঙ্গে শেয়ার করবেন না।
              </Alert>
              <Alert variant="danger">
                High risk indicators detected. Verify independently before
                acting.
              </Alert>
            </div>
          </CardContent>
        </Card>
      </section>

      <section aria-labelledby="forms-heading" className="space-y-4">
        <h2 id="forms-heading" className="text-xl font-semibold">
          Form &amp; Application State Primitives
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardContent className="space-y-4 p-6 pt-6">
              <div className="space-y-2">
                <Label htmlFor="ds-url">Suspicious URL (Synthetic)</Label>
                <Input
                  id="ds-url"
                  placeholder="https://example-verify.invalid"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ds-msg">Suspicious Message (Synthetic)</Label>
                <Textarea
                  id="ds-msg"
                  placeholder="সন্দেহজনক বার্তা এখানে লিখুন..."
                />
              </div>
            </CardContent>
          </Card>
          <div className="space-y-4">
            <Skeleton className="h-12 w-full" />
            <EmptyState
              title="No matching records"
              description="Try adjusting your search query or filters."
            />
            <ErrorState
              title="Service temporarily unavailable"
              description="Please retry in a moment."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
