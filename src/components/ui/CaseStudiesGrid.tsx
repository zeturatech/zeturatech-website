"use client";
import { caseStudies } from "@/data/case-studies";
import { CaseStudyCard } from "@/components/ui/CaseStudyCard";

export function CaseStudiesGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {caseStudies.map((study, index) => (
        <CaseStudyCard key={study.id} study={study} index={index} />
      ))}
    </div>
  );
}
