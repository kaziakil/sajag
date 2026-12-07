import {
  CommonScamsSection,
  FinalCTASection,
  HeroSection,
  HowItWorksSection,
  ReportAndPrivacySections,
  VerdictExplanationSection,
} from "@/components/home/homepage-sections";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <HowItWorksSection />
      <VerdictExplanationSection />
      <CommonScamsSection />
      <ReportAndPrivacySections />
      <FinalCTASection />
    </div>
  );
}
