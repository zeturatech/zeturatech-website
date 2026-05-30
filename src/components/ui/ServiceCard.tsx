"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "./Button";

export function ServiceCard({ service, index }: { service: any; index: number }) {
  const Icon = service.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative rounded-2xl border bg-card p-6 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
        <Icon size={24} />
      </div>
      
      <h3 className="mb-2 text-xl font-bold">{service.title}</h3>
      <p className="mb-6 text-muted-foreground line-clamp-2">{service.description}</p>
      
      <div className="space-y-3 mb-6">
        <div className="flex items-start space-x-2">
          <CheckCircle2 className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
          <p className="text-sm"><span className="font-semibold">Problem:</span> {service.problemSolved}</p>
        </div>
        <div className="flex items-start space-x-2">
          <CheckCircle2 className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
          <p className="text-sm"><span className="font-semibold">Solution:</span> {service.whatWeBuild}</p>
        </div>
      </div>
      
      <div className="mt-auto flex items-center justify-between pt-4 border-t">
        <span className="text-sm font-medium text-muted-foreground">{service.startingPoint}</span>
        <Button variant="ghost" className="group/btn" asChild>
          <Link href={service.href}>
            Learn more
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </Button>
      </div>
    </motion.div>
  );
}
