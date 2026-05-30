"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "./Button";

export function CaseStudyCard({ study, index }: { study: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex flex-col rounded-2xl border bg-card overflow-hidden group hover:shadow-xl transition-shadow"
    >
      <div className="aspect-video bg-muted relative overflow-hidden flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900">
         {/* Placeholder for image */}
         <div className="text-center p-6">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 text-xs font-semibold mb-2">
              {study.industry}
            </span>
            <h4 className="font-bold text-lg text-slate-700 dark:text-slate-300">
              {study.client}
            </h4>
         </div>
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">{study.title}</h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{study.problem}</p>
        
        <div className="mb-6 flex flex-wrap gap-2">
          {study.stack.slice(0, 3).map((tech: string) => (
            <span key={tech} className="inline-flex items-center rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
              {tech}
            </span>
          ))}
          {study.stack.length > 3 && (
            <span className="inline-flex items-center rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
              +{study.stack.length - 3}
            </span>
          )}
        </div>
        
        <div className="mt-auto border-t pt-4">
          <p className="text-sm font-medium text-green-600 dark:text-green-400 mb-4">
            Outcome: {study.outcome.replace('Placeholder: ', '')}
          </p>
          <Button variant="outline" className="w-full" asChild>
            <Link href={`/work`}>
              Read Case Study
            </Link>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
