"use client";

import { caseStudies } from "@/data/case-studies";
import { CaseStudyCard } from "@/components/ui/CaseStudyCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CaseStudiesPreview() {
  // Show only first 3 case studies on the home page preview
  const previewStudies = caseStudies.slice(0, 3);

  return (
    <section className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <SectionHeading 
            title="System Concepts & Architecture" 
            subtitle="Explore how we structure custom software and CRM workflows for specific industries."
            align="left"
            className="mb-0 max-w-2xl"
          />
          <Button variant="ghost" className="mt-6 md:mt-0 group" asChild>
            <Link href="/work">
              View All Concepts
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {previewStudies.map((study, index) => (
            <CaseStudyCard key={study.id} study={study} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
