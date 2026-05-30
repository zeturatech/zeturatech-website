"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Lightbulb, Code2, Rocket, LineChart } from "lucide-react";

export function ProcessSection() {
  const steps = [
    {
      title: "Discovery & Strategy",
      description: "We audit your current workflow, identify bottlenecks, and map out a digital system that solves them.",
      icon: Lightbulb
    },
    {
      title: "Design & Architecture",
      description: "We create the technical blueprint, database schema, and high-fidelity UI designs for your approval.",
      icon: Code2
    },
    {
      title: "Development & AI Integration",
      description: "Our engineers build the core system, integrate necessary APIs, and train AI models if required.",
      icon: Rocket
    },
    {
      title: "Launch & Growth",
      description: "We deploy the system, train your team, and provide ongoing SEO and conversion rate optimization.",
      icon: LineChart
    }
  ];

  return (
    <section className="py-24 bg-slate-950 text-slate-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-blue-600/20 blur-[100px]" />
      <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-96 h-96 rounded-full bg-cyan-600/20 blur-[100px]" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <SectionHeading 
          title="How We Work" 
          subtitle="A systematic approach to building reliable digital infrastructure."
          className="text-white [&_p]:text-slate-400"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative mt-16">
          {/* Connecting line */}
          <div className="absolute top-8 left-0 w-full h-[2px] bg-slate-800 hidden lg:block" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative z-10 flex flex-col items-center text-center lg:items-start lg:text-left"
            >
              <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-400 mb-6 shadow-xl relative">
                <step.icon size={28} />
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold text-white border-4 border-slate-950">
                  {index + 1}
                </div>
              </div>
              <h4 className="text-xl font-bold mb-3">{step.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
