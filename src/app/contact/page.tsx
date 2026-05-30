import { ContactForm } from "@/components/ui/ContactForm";
import { Mail, MapPin, Phone } from "lucide-react";

export const metadata = {
  title: "Contact Us | Start Building Your System",
  description: "Get in touch with Zetura Tech Systems to discuss your custom software, AI automation, or website project.",
};

export default function ContactPage() {
  return (
    <section className="py-24 relative">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-96 bg-slate-50 dark:bg-slate-900/20 -z-10" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
              Let's Build Something Great
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Ready to automate your workflows or launch a high-converting website? Fill out the form below and our team will get back to you within 24 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                <div className="space-y-6 text-muted-foreground">
                  <div className="flex items-start">
                    <Mail className="w-6 h-6 mr-4 text-blue-600 mt-1" />
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <a href="mailto:hello@zeturatech.com" className="hover:text-blue-600 transition-colors">
                        hello@zeturatech.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Phone className="w-6 h-6 mr-4 text-blue-600 mt-1" />
                    <div>
                      <p className="font-medium text-foreground">Phone</p>
                      <a href="tel:+15551234567" className="hover:text-blue-600 transition-colors">
                        +1 (555) 123-4567
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <MapPin className="w-6 h-6 mr-4 text-blue-600 mt-1" />
                    <div>
                      <p className="font-medium text-foreground">Headquarters</p>
                      <p>
                        100 Innovation Drive<br />
                        Tech District, TX 75001
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-900/50">
                <h4 className="font-bold mb-2 text-blue-800 dark:text-blue-300">What happens next?</h4>
                <ol className="list-decimal list-inside space-y-2 text-sm text-blue-700/80 dark:text-blue-400/80">
                  <li>We review your requirements.</li>
                  <li>We schedule a 30-min discovery call.</li>
                  <li>We provide a detailed architecture plan and proposal.</li>
                </ol>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
