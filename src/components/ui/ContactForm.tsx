"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { contactFormSchema } from "@/lib/validations";
import { submitLeadToCommandCenter } from "@/lib/command-center";
import { Button } from "./Button";
import { Input } from "./Input";
import { Textarea } from "./Textarea";
import { Label } from "./Label";
import { Loader2 } from "lucide-react";

type ContactFormValues = z.infer<typeof contactFormSchema>;

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await submitLeadToCommandCenter({ ...data, source: "Contact Form" });
      setIsSuccess(true);
      reset();
    } catch (error) {
      console.error("Submission failed:", error);
      setSubmitError("Something went wrong while submitting your request. Please try again or contact us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="p-8 text-center glass rounded-xl border border-green-500/20 bg-green-500/5">
        <h3 className="text-2xl font-bold text-green-500 mb-2">Message Sent Successfully!</h3>
        <p className="text-muted-foreground">
          Thanks. Your request has been received. We’ll review your details and get back shortly.
        </p>
        <Button className="mt-6" onClick={() => setIsSuccess(false)} variant="outline">
          Send another message
        </Button>
      </div>
    );
  }


  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name</Label>
          <Input id="fullName" placeholder="John Doe" {...register("fullName")} />
          {errors.fullName && <p className="text-sm text-red-500">{errors.fullName.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input id="email" type="email" placeholder="john@company.com" {...register("email")} />
          {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="companyName">Company Name (Optional)</Label>
          <Input id="companyName" placeholder="Acme Inc." {...register("companyName")} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number (Optional)</Label>
          <Input id="phone" placeholder="+91 98765 43210" {...register("phone")} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="serviceInterest">Service Interest</Label>
          <select 
            id="serviceInterest" 
            className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            {...register("serviceInterest")}
          >
            <option value="">Select a service...</option>
            <option value="Website + Lead System">Website + Lead System</option>
            <option value="Custom CRM">Custom CRM</option>
            <option value="SaaS MVP">SaaS MVP</option>
            <option value="ERP-lite">ERP-lite</option>
            <option value="SEO + Growth">SEO + Growth</option>
            <option value="AI Automation">AI Automation</option>
            <option value="Not Sure Yet">Not Sure Yet</option>
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="budgetRange">Budget Range</Label>
          <select 
            id="budgetRange" 
            className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            {...register("budgetRange")}
          >
            <option value="">Select a budget...</option>
            <option value="Below ₹50,000">Below ₹50,000</option>
            <option value="₹50,000 – ₹1,00,000">₹50,000 – ₹1,00,000</option>
            <option value="₹1,00,000 – ₹3,00,000">₹1,00,000 – ₹3,00,000</option>
            <option value="₹3,00,000 – ₹7,00,000">₹3,00,000 – ₹7,00,000</option>
            <option value="₹7,00,000+">₹7,00,000+</option>
            <option value="Not Sure Yet">Not Sure Yet</option>
          </select>
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Project Details</Label>
        <Textarea 
          id="message" 
          placeholder="Tell us about your current workflow, challenges, and what you're looking to build..." 
          className="h-32"
          {...register("message")} 
        />
        {errors.message && <p className="text-sm text-red-500">{errors.message.message}</p>}
      </div>
      {submitError && (
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm">
          {submitError}
        </div>
      )}
      <Button type="submit" className="w-full h-12 text-lg" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Sending...
          </>
        ) : (
          "Book Strategy Call"
        )}
      </Button>
    </form>
  );
}
