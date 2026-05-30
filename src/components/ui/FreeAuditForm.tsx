"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { freeAuditFormSchema } from "@/lib/validations";
import { submitLeadToCommandCenter } from "@/lib/command-center";
import { Button } from "./Button";
import { Input } from "./Input";
import { Textarea } from "./Textarea";
import { Label } from "./Label";
import { Loader2 } from "lucide-react";

type FreeAuditFormValues = z.infer<typeof freeAuditFormSchema>;

export function FreeAuditForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<FreeAuditFormValues>({
    resolver: zodResolver(freeAuditFormSchema),
  });

  const onSubmit = async (data: FreeAuditFormValues) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await submitLeadToCommandCenter({ ...data, source: "Website Free Audit" });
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
      <div className="p-8 text-center glass rounded-xl border border-blue-500/20 bg-blue-500/5">
        <h3 className="text-2xl font-bold text-blue-500 mb-2">Audit Request Received!</h3>
        <p className="text-muted-foreground">
          Thanks. Your request has been received. We’ll review your details and get back shortly.
        </p>
      </div>
    );
  }


  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name</Label>
          <Input id="fullName" placeholder="Jane Smith" {...register("fullName")} />
          {errors.fullName && <p className="text-sm text-red-500">{errors.fullName.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="companyName">Company Name</Label>
          <Input id="companyName" placeholder="Acme Logistics" {...register("companyName")} />
          {errors.companyName && <p className="text-sm text-red-500">{errors.companyName.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Work Email</Label>
          <Input id="email" type="email" placeholder="jane@acme.com" {...register("email")} />
          {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <Input id="phone" placeholder="+91 98765 43210" {...register("phone")} />
          {errors.phone && <p className="text-sm text-red-500">{errors.phone.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="websiteUrl">Website URL (to audit)</Label>
          <Input id="websiteUrl" placeholder="https://www.yourwebsite.com" {...register("websiteUrl")} />
          {errors.websiteUrl && <p className="text-sm text-red-500">{errors.websiteUrl.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <Input id="city" placeholder="Mumbai, Bangalore, etc." {...register("city")} />
          {errors.city && <p className="text-sm text-red-500">{errors.city.message}</p>}
        </div>
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="industry">Industry</Label>
          <Input id="industry" placeholder="E.g., Real Estate, Healthcare, E-commerce..." {...register("industry")} />
          {errors.industry && <p className="text-sm text-red-500">{errors.industry.message}</p>}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="mainChallenge">Main Challenge (Why do you need this audit?)</Label>
        <Textarea 
          id="mainChallenge" 
          placeholder="E.g., We get traffic but no leads. Our CRM is a mess. We want to rank higher on Google..." 
          className="h-24"
          {...register("mainChallenge")} 
        />
        {errors.mainChallenge && <p className="text-sm text-red-500">{errors.mainChallenge.message}</p>}
      </div>
      {submitError && (
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm">
          {submitError}
        </div>
      )}
      <Button type="submit" className="w-full h-12 text-lg bg-blue-600 hover:bg-blue-700 text-white" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Submitting Request...
          </>
        ) : (
          "Request Free Website & Lead Flow Audit"
        )}
      </Button>
    </form>
  );
}
