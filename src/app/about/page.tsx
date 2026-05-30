import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import { Hexagon, Zap, Shield, Target } from "lucide-react";
import { Card } from "@/components/ui/Card";

export const metadata = {
  title: "About Us | The Engineering Team Behind The Systems",
  description: "Learn about Zetura Tech Systems, our mission to automate business operations, and the core values that drive our engineering.",
};

export default function AboutPage() {
  const values = [
    {
      title: "Systems Thinking",
      description: "We don't just write code; we design interconnected systems that solve holistic business problems.",
      icon: Hexagon
    },
    {
      title: "Speed to Value",
      description: "We utilize modern frameworks and AI accelerators to deploy reliable infrastructure in record time.",
      icon: Zap
    },
    {
      title: "Bulletproof Reliability",
      description: "Your operations depend on our software. We engineer for maximum uptime, security, and scalability.",
      icon: Shield
    },
    {
      title: "Outcome Driven",
      description: "Every feature we build is tied to a measurable business outcome: more leads, less manual work, or higher margins.",
      icon: Target
    }
  ];

  return (
    <>
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
              Engineering the Future of Business Operations
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Zetura Tech Systems was founded on a simple premise: too many businesses are held back by manual workflows, disconnected tools, and slow websites. We build the digital infrastructure that removes these bottlenecks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-24">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                We believe that custom software and AI shouldn't just be for massive enterprises. Our mission is to democratize access to high-performance operational systems for startups and SMEs.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Whether you need a high-converting marketing website, a custom CRM to manage your sales pipeline, or an AI agent to handle customer support, our engineering team has the expertise to architect and deliver it.
              </p>
            </div>
            <div className="relative h-[400px] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800/50 border flex items-center justify-center p-8">
               {/* Decorative Abstract Art */}
               <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl animate-pulse" />
               <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
               <Hexagon size={120} className="text-slate-200 dark:text-slate-700 relative z-10" strokeWidth={1} />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50 dark:bg-slate-900/20">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading 
            title="Our Core Values" 
            subtitle="The principles that guide our engineering and design decisions."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {values.map((value, i) => (
              <Card key={i} className="p-6 bg-white dark:bg-slate-950/50 border-slate-200 dark:border-slate-800">
                <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-4">
                  <value.icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
