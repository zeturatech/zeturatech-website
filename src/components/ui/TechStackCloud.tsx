"use client";

import { motion } from "framer-motion";

export function TechStackCloud() {
  const technologies = [
    "Next.js", "React", "TypeScript", "Node.js", 
    "PostgreSQL", "Supabase", "Prisma", "Tailwind CSS",
    "Framer Motion", "Stripe", "AWS", "Vercel",
    "OpenAI", "Anthropic", "Python", "GraphQL"
  ];

  return (
    <div className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-4xl mx-auto">
      {technologies.map((tech, i) => (
        <motion.div
          key={tech}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05, type: "spring" }}
          className="px-4 py-2 rounded-full border bg-card text-sm md:text-base font-medium shadow-sm hover:border-blue-500 hover:text-blue-600 transition-colors cursor-default"
        >
          {tech}
        </motion.div>
      ))}
    </div>
  );
}
