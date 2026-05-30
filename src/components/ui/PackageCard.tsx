"use client";

import { CheckCircle2 } from "lucide-react";
import { Button } from "./Button";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function PackageCard({ pkg, isPopular = false }: { pkg: any, isPopular?: boolean }) {
  return (
    <div className={cn(
      "relative flex flex-col rounded-2xl border bg-card p-6 sm:p-8 shadow-sm",
      isPopular ? "border-blue-500 shadow-xl shadow-blue-500/10 md:-translate-y-4" : ""
    )}>
      {isPopular && (
        <div className="absolute -top-4 left-0 right-0 flex justify-center">
          <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
            Most Popular
          </span>
        </div>
      )}
      
      <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
      <p className="text-muted-foreground mb-6 h-12">{pkg.description}</p>
      
      <div className="mb-6 flex items-baseline text-4xl font-extrabold">
        {pkg.price}
      </div>
      
      <ul className="mb-8 space-y-3 flex-1">
        {pkg.features.map((feature: string, i: number) => (
          <li key={i} className="flex items-start">
            <CheckCircle2 className="mr-3 h-5 w-5 text-blue-500 shrink-0" />
            <span className="text-sm">{feature}</span>
          </li>
        ))}
      </ul>
      
      <Button 
        className="w-full mt-auto" 
        variant={isPopular ? "default" : "outline"}
        asChild
      >
        <Link href="/contact">
          Get Started
        </Link>
      </Button>
    </div>
  );
}
