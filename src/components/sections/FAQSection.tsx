"use client";

import { faqs } from "@/data/faqs";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FAQSection() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900/20">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading 
          title="Frequently Asked Questions" 
          subtitle="Everything you need to know about our process, pricing, and services."
        />
        
        <FAQAccordion faqs={faqs} />
      </div>
    </section>
  );
}
