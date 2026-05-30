import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import { IndustriesGrid } from "@/components/ui/IndustriesGrid";

export const metadata = {
  title: "Industries We Serve",
  description: "We build specialized digital systems for real estate, clinics, local services, education, and growing B2B companies.",
};

export default function IndustriesPage() {
  return (
    <>
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading 
            title="Industry-Specific Systems" 
            subtitle="Generic software doesn't cut it. We design our CRM implementations and software architectures around the specific workflows of your industry."
          />
          
          <IndustriesGrid />
        </div>
      </section>

      <CTASection />
    </>
  );
}
