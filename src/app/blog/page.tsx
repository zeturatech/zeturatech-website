import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import Link from "next/link";
import { Card } from "@/components/ui/Card";

export const metadata = {
  title: "Engineering Blog | AI, Automation & Software Architecture",
  description: "Insights, guides, and engineering logs from the team at Zetura Tech Systems.",
};

export default function BlogPage() {
  const posts = [
    {
      id: "how-we-build-ai-agents",
      title: "How We Build Autonomous AI Agents for Customer Support",
      excerpt: "A deep dive into our architecture for creating AI agents that actually resolve customer issues rather than just deflecting them.",
      date: "October 12, 2023",
      category: "AI & Automation"
    },
    {
      id: "modern-crm-architecture",
      title: "Why Your SaaS Needs a Custom CRM Layer",
      excerpt: "Off-the-shelf CRMs often create bottlenecks. Here's how we architect custom CRM layers that integrate seamlessly with your product.",
      date: "September 28, 2023",
      category: "Software Engineering"
    },
    {
      id: "nextjs-performance",
      title: "Achieving Perfect Lighthouse Scores in Next.js",
      excerpt: "Our front-end engineering playbook for building blazing fast, highly converting landing pages using Next.js App Router.",
      date: "September 15, 2023",
      category: "Frontend Development"
    }
  ];

  return (
    <>
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading 
            title="Engineering Blog" 
            subtitle="Insights, case studies, and architecture deep dives from our team."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {posts.map((post) => (
              <Card key={post.id} className="h-full flex flex-col group overflow-hidden border-slate-200 dark:border-slate-800">
                <div className="h-48 bg-slate-100 dark:bg-slate-900 relative overflow-hidden">
                   {/* Placeholder for blog image */}
                   <div className="absolute inset-0 opacity-50 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                      {post.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{post.date}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 flex-1 text-sm leading-relaxed">
                    {post.excerpt}
                  </p>
                  <Link href={`#`} className="text-sm font-medium text-blue-600 dark:text-blue-400 flex items-center group-hover:underline">
                    Read Article
                    <svg className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
