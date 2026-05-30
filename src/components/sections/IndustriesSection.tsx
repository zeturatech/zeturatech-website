"use client";

import { industries } from "@/data/industries";
import { IndustryCard } from "@/components/ui/IndustryCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function IndustriesSection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading 
          title="Industries We Serve" 
          subtitle="Specialized digital systems for businesses with complex workflows and high-value customers."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => (
            <IndustryCard key={industry.id} industry={industry} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
