"use client";

import { services } from "@/data/services";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServicesOverview() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900/20 relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <SectionHeading 
          title="Core Solutions & Systems" 
          subtitle="We build targeted systems that solve specific business bottlenecks, from lead generation to full operational control."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
