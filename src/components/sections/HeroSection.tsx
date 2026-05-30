"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { AnimatedGradientText } from "@/components/ui/AnimatedGradientText";
import { FloatingDashboardMockup } from "@/components/ui/FloatingDashboardMockup";
import { AnimatedGridBackground } from "@/components/ui/AnimatedGridBackground";

export function HeroSection() {
  return (
    <section className="relative pt-24 pb-32 md:pt-36 md:pb-40 overflow-hidden">
      <AnimatedGridBackground />
      
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-semibold mb-6 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse mr-2"></span>
              Future-Proof Your Operations
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
              Build Smarter Digital Systems That Help Your <AnimatedGradientText text="Business Scale" />
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0">
              Zetura Tech Systems helps startups, SMEs, and growing businesses automate operations, generate leads, and launch custom software using websites, CRM, ERP, SaaS, SEO, and AI agents.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <Button size="lg" className="w-full sm:w-auto h-12 px-8 text-base shadow-lg shadow-blue-500/20" asChild>
                <Link href="/contact">Book a Free Strategy Call</Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 px-8 text-base bg-background/50 backdrop-blur-sm" asChild>
                <Link href="/services">Explore Services</Link>
              </Button>
            </div>
          </motion.div>

          <div className="relative mt-8 lg:mt-0">
            <FloatingDashboardMockup />
          </div>

        </div>
      </div>
    </section>
  );
}
