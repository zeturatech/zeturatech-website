"use client";
import { industries } from "@/data/industries";
import { IndustryCard } from "@/components/ui/IndustryCard";

export function IndustriesGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {industries.map((industry, index) => (
        <IndustryCard key={industry.id} industry={industry} index={index} />
      ))}
    </div>
  );
}
