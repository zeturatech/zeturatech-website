import { FreeAuditForm } from "@/components/ui/FreeAuditForm";
import { CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Get a Free Technical Audit | Zetura Tech Systems",
  description: "Request a free, comprehensive technical audit of your website, SEO, or software architecture.",
};

export default function FreeAuditPage() {
  const deliverables = [
    "Performance & Core Web Vitals Analysis",
    "Technical SEO & Visibility Review",
    "UI/UX & Conversion Rate Assessment",
    "Security & Architecture Recommendations",
    "Custom Action Plan for Improvement"
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Sales Copy */}
            <div>
              <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-semibold mb-6 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
                100% Free. No Commitment.
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 leading-tight">
                Stop Guessing. Know Exactly What's Holding Your System Back.
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Enter your details and our engineering team will manually review your current digital infrastructure. We'll send you a detailed video breakdown of bottlenecks and exactly how to fix them.
              </p>
              
              <div className="space-y-4 mb-8">
                <h3 className="font-bold text-lg">What you'll get in the audit:</h3>
                <ul className="space-y-3">
                  {deliverables.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Form */}
            <div className="relative">
              {/* Decorative glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur-lg opacity-30 dark:opacity-20 pointer-events-none" />
              
              <div className="relative bg-white dark:bg-slate-950 p-6 sm:p-8 rounded-2xl border shadow-xl">
                <h2 className="text-2xl font-bold mb-6 text-center">Request Your Free Audit</h2>
                <FreeAuditForm />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
