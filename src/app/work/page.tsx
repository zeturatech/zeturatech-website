import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import { CaseStudiesGrid } from "@/components/ui/CaseStudiesGrid";

export const metadata = {
  title: "Our Work & System Concepts",
  description: "Explore the custom software, CRM architectures, and AI workflows we design for modern businesses.",
};

export default function WorkPage() {
  return (
    <>
      <section className="py-24 bg-slate-50 dark:bg-slate-900/20">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading 
            title="Architectural Concepts & Case Studies" 
            subtitle="A deep dive into how we solve complex business problems through custom software engineering and workflow automation."
          />
          
          <CaseStudiesGrid />
        </div>
      </section>

      <CTASection />
    </>
  );
}
