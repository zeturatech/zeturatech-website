"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import * as Icons from "lucide-react";

export function IndustryCard({ industry, index }: { industry: any; index: number }) {
  // @ts-ignore
  const Icon = Icons[industry.icon] || Icons.Building2;

  return (
    <Link href={industry.href}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.1 }}
        className="group flex flex-col items-center text-center p-6 rounded-2xl border bg-card hover:border-blue-500/50 hover:shadow-lg transition-all"
      >
        <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-600 group-hover:bg-blue-600 group-hover:text-white transition-colors dark:bg-slate-800 dark:text-slate-400">
          <Icon size={28} />
        </div>
        <h3 className="mb-2 font-bold text-lg">{industry.title}</h3>
        <p className="text-sm text-muted-foreground">{industry.description}</p>
      </motion.div>
    </Link>
  );
}
