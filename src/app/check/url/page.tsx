"use client";

import Link from "next/link";
import { Info, Link2 } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLocale } from "@/lib/localization/context";

export default function CheckUrlPlaceholderPage() {
  const { t } = useLocale();

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <Card>
        <CardContent className="space-y-5 pt-6">
          <div className="flex items-center gap-2.5 text-secondary">
            <Link2 className="h-6 w-6" aria-hidden="true" />
            <h1 className="text-xl font-bold text-primary sm:text-2xl">
              {t.checkStub.urlTitle}
            </h1>
          </div>

          <Alert variant="info" role="note">
            <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p>{t.checkStub.notice}</p>
          </Alert>

          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/">{t.checkStub.backHome}</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/learn">{t.checkStub.goLearn}</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
