"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, Lock, Shield } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth/client";
import { useLocale } from "@/lib/localization/context";

function StaffLoginForm() {
  const { locale } = useLocale();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const rawNext = searchParams.get("next");
  const safeNext =
    rawNext && rawNext.startsWith("/") && !rawNext.startsWith("//")
      ? rawNext
      : "/admin";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!email.trim() || password.length < 12) {
      setError(
        locale === "bn"
          ? "সঠিক ইমেইল ও অন্তত ১২ অক্ষরের পাসওয়ার্ড দিন।"
          : "Enter a valid email and a password of at least 12 characters.",
      );
      return;
    }

    setLoading(true);
    try {
      const res = await authClient.signIn.email({
        email: email.trim(),
        password,
      });

      if (res.error) {
        // Generic non-enumerating message
        setError(
          locale === "bn"
            ? "প্রবেশ তথ্য যাচাই করা যায়নি অথবা সার্ভিসটি এখনো সক্রিয় নয়।"
            : "Unable to sign in with those credentials, or auth service is not yet configured.",
        );
      } else {
        router.push(safeNext);
      }
    } catch {
      setError(
        locale === "bn"
          ? "প্রবেশ তথ্য যাচাই করা যায়নি অথবা সার্ভিসটি এখনো সক্রিয় নয়।"
          : "Unable to sign in with those credentials, or auth service is not yet configured.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="border-t-4 border-t-primary border-border shadow-md">
      <CardContent className="space-y-5 pt-6 sm:pt-6">
        <div className="flex items-center gap-3 text-primary">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Shield className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-xl font-bold sm:text-2xl">
              {locale === "bn"
                ? "SAJAG স্টাফ পোর্টাল লগইন"
                : "SAJAG Staff Portal Sign-In"}
            </h1>
            <p className="text-xs text-muted-foreground">
              {locale === "bn"
                ? "শুধুমাত্র অনুমোদিত মডারেটর ও অ্যাডমিনদের জন্য (MFA সুরক্ষিত)"
                : "Authorised moderators and administrators only (MFA-protected)"}
            </p>
          </div>
        </div>

        <Alert variant="info" role="note">
          <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p className="text-xs">
            {locale === "bn"
              ? "সাধারণ ব্যবহারকারীদের মেসেজ বা লিংক যাচাই করতে কোনো লগইন বা অ্যাকাউন্টের প্রয়োজন নেই।"
              : "Public users never need an account or login to check suspicious messages or links."}
          </p>
        </Alert>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="staff-email">
              {locale === "bn" ? "স্টাফ ইমেইল" : "Staff Email"}
            </Label>
            <Input
              id="staff-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="staff-password">
              {locale === "bn" ? "পাসওয়ার্ড" : "Password"}
            </Label>
            <Input
              id="staff-password"
              type="password"
              autoComplete="current-password"
              required
              minLength={12}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <Alert variant="danger" role="alert">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{error}</span>
            </Alert>
          )}

          <Button type="submit" size="lg" disabled={loading} className="w-full">
            {loading
              ? locale === "bn"
                ? "যাচাই হচ্ছে..."
                : "Signing in..."
              : locale === "bn"
                ? "সাইন ইন করুন"
                : "Sign In"}
          </Button>
        </form>

        <div className="border-t border-border-muted pt-3 text-center text-xs">
          <Link href="/" className="font-semibold text-primary hover:underline">
            {locale === "bn"
              ? "পাবলিক হোমপেজে ফিরে যান"
              : "Return to Public Homepage"}
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

export default function AdminLoginPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <Suspense fallback={<div className="h-72 rounded-xl bg-surface-muted" />}>
        <StaffLoginForm />
      </Suspense>
    </div>
  );
}
