import {
  CommonScamsSection,
  FinalCTASection,
  HeroSection,
  HowItWorksSection,
  QuickCheckSection,
  ReportAndPrivacySections,
  VerdictExplanationSection,
} from "@/components/home/homepage-sections";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <div className="mx-auto max-w-6xl space-y-14 px-4 py-10 sm:px-6 sm:py-12">
        <QuickCheckSection />
        <HowItWorksSection />
        <VerdictExplanationSection />
        <CommonScamsSection />
        <ReportAndPrivacySections />
        <FinalCTASection />
      </div>
    </div>
  );
}
