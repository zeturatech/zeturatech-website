import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesGrid } from "@/components/ui/ServicesGrid";

export const metadata = {
  title: "Our Services | Custom Software, AI & Automation",
  description: "Explore our comprehensive suite of digital services designed to automate your workflows, capture more leads, and build robust software infrastructure.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="py-24 bg-slate-50 dark:bg-slate-900/20">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading 
            title="Systems We Build" 
            subtitle="From targeted AI automation to full-scale enterprise software, we engineer solutions that solve complex operational challenges."
          />
          
          <ServicesGrid />
        </div>
      </section>

      <ProcessSection />
      
      <CTASection />
    </>
  );
}
