import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CaseStudiesPreview } from "@/components/sections/CaseStudiesPreview";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesOverview />
      <ProcessSection />
      <CaseStudiesPreview />
      <IndustriesSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
