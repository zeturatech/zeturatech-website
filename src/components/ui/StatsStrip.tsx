"use client";

import { motion } from "framer-motion";

export function StatsStrip() {
  const stats = [
    { label: "Systems Built", value: "20+" },
    { label: "Client ROI", value: "3x" },
    { label: "Hours Saved", value: "10k+" },
    { label: "Support", value: "24/7" },
  ];

  return (
    <div className="border-y bg-slate-50 dark:bg-slate-900/50 py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-border">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="text-3xl md:text-5xl font-extrabold text-blue-600 dark:text-blue-400 mb-2">
                {stat.value}
              </div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
