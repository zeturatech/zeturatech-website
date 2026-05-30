"use client";

import { motion } from "framer-motion";
import { ArrowRight, User, Database, MessageSquare, BellRing } from "lucide-react";

export function WorkflowVisualizer() {
  const steps = [
    { icon: User, label: "Lead Captures", desc: "Via Website / Ads" },
    { icon: Database, label: "CRM Sync", desc: "Auto-Assignment" },
    { icon: MessageSquare, label: "WhatsApp", desc: "Instant Welcome" },
    { icon: BellRing, label: "Follow-up", desc: "Automated Reminders" }
  ];

  return (
    <div className="py-12 px-4 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border">
      <div className="max-w-4xl mx-auto">
        <div className="relative flex flex-col md:flex-row justify-between items-center gap-8 md:gap-0">
          
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-blue-200 dark:bg-blue-900/50 -translate-y-1/2 hidden md:block" />
          
          {/* Animated Line */}
          <motion.div 
            className="absolute top-1/2 left-0 h-1 bg-blue-600 -translate-y-1/2 hidden md:block"
            initial={{ width: "0%" }}
            whileInView={{ width: "100%" }}
            transition={{ duration: 2, ease: "easeInOut" }}
            viewport={{ once: true }}
          />

          {steps.map((step, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center">
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.5, type: "spring" }}
                className="w-16 h-16 rounded-full bg-white dark:bg-slate-950 border-4 border-blue-100 dark:border-blue-900 flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-xl mb-4"
              >
                <step.icon size={24} />
              </motion.div>
              <div className="text-center bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm px-4 py-2 rounded-xl shadow-sm border">
                <h4 className="font-bold text-sm">{step.label}</h4>
                <p className="text-xs text-muted-foreground">{step.desc}</p>
              </div>
              
              {/* Mobile arrow */}
              {i < steps.length - 1 && (
                <div className="md:hidden mt-6 mb-2 text-blue-300">
                  <ArrowRight className="rotate-90" />
                </div>
              )}
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}
