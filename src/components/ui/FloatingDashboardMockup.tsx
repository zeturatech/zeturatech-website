"use client";

import { motion } from "framer-motion";
import { BarChart3, Users, Globe, Database, TrendingUp, Cpu } from "lucide-react";

export function FloatingDashboardMockup() {
  return (
    <div className="relative w-full max-w-2xl mx-auto h-[400px] sm:h-[500px]">
      {/* Background glow */}
      <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-[100px] animate-pulse-slow" />
      
      {/* Main Dashboard Panel */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute inset-x-4 bottom-0 top-12 rounded-t-2xl glass-card border-b-0 overflow-hidden flex flex-col"
      >
        {/* Mockup Header */}
        <div className="h-12 border-b border-white/10 dark:border-white/5 flex items-center px-4 space-x-2 bg-white/50 dark:bg-black/20">
          <div className="w-3 h-3 rounded-full bg-red-400/80" />
          <div className="w-3 h-3 rounded-full bg-amber-400/80" />
          <div className="w-3 h-3 rounded-full bg-green-400/80" />
        </div>
        
        {/* Mockup Body */}
        <div className="p-6 flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 bg-gradient-to-br from-white/40 to-white/10 dark:from-black/40 dark:to-black/10">
          <div className="space-y-4">
            <div className="h-24 rounded-lg bg-blue-500/10 border border-blue-500/20 p-4 flex flex-col justify-between">
              <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400">
                <Users size={16} />
                <span className="text-sm font-medium">New Leads</span>
              </div>
              <div className="text-3xl font-bold">+124</div>
            </div>
            <div className="h-32 rounded-lg bg-indigo-500/10 border border-indigo-500/20 p-4">
              <div className="flex items-center space-x-2 mb-4 text-indigo-600 dark:text-indigo-400">
                <Database size={16} />
                <span className="text-sm font-medium">CRM Pipeline</span>
              </div>
              <div className="space-y-2">
                <div className="h-2 rounded-full bg-indigo-500/20 w-full overflow-hidden">
                  <div className="h-full bg-indigo-500 w-[70%]" />
                </div>
                <div className="h-2 rounded-full bg-indigo-500/20 w-full overflow-hidden">
                  <div className="h-full bg-indigo-500 w-[45%]" />
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-4 hidden md:block">
            <div className="h-full rounded-lg bg-cyan-500/10 border border-cyan-500/20 p-4">
               <div className="flex items-center space-x-2 mb-4 text-cyan-600 dark:text-cyan-400">
                <TrendingUp size={16} />
                <span className="text-sm font-medium">SEO Growth</span>
              </div>
              <div className="flex items-end h-32 space-x-2">
                {[40, 55, 45, 70, 65, 85, 100].map((height, i) => (
                  <div key={i} className="flex-1 bg-cyan-500/50 rounded-t-sm" style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-4 top-24 glass-card p-4 rounded-xl flex items-center space-x-3 shadow-2xl"
      >
        <div className="bg-blue-500 p-2 rounded-lg text-white">
          <Globe size={20} />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Website</p>
          <p className="text-sm font-bold">Optimized</p>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute -right-4 top-40 glass-card p-4 rounded-xl flex items-center space-x-3 shadow-2xl"
      >
        <div className="bg-violet-500 p-2 rounded-lg text-white">
          <Cpu size={20} />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">AI Agent</p>
          <p className="text-sm font-bold">Active</p>
        </div>
      </motion.div>
    </div>
  );
}
