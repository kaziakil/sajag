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
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-6 sm:py-10">
      <HeroSection />
      <QuickCheckSection />
      <HowItWorksSection />
      <VerdictExplanationSection />
      <CommonScamsSection />
      <ReportAndPrivacySections />
      <FinalCTASection />
    </div>
  );
}
