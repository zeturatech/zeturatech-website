import { NextResponse } from 'next/server';
import { z } from 'zod';

const leadSchema = z.object({
  fullName: z.string().min(2, { message: "Name must be at least 2 characters." }),
  companyName: z.string().optional(),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().optional(),
  city: z.string().optional(),
  websiteUrl: z.string().optional(),
  serviceInterest: z.string().optional(),
  budgetRange: z.string().optional(),
  message: z.string().optional(),
  industry: z.string().optional(),
  mainChallenge: z.string().optional(),
  source: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate request body
    const result = leadSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, message: 'Invalid data provided', errors: result.error.format() },
        { status: 400 }
      );
    }
    
    const validatedData = result.data;

    // Retrieve environment variables
    const commandCenterEndpoint = process.env.COMMAND_CENTER_LEAD_ENDPOINT;
    const formSecret = process.env.ZETURA_FORM_SECRET;

    if (!commandCenterEndpoint || !formSecret) {
      console.error('[API/Leads] Missing server configuration: COMMAND_CENTER_LEAD_ENDPOINT or ZETURA_FORM_SECRET is undefined.');
      return NextResponse.json(
        { success: false, message: 'Server configuration error' },
        { status: 500 }
      );
    }

    // Normalize form fields for Command Center CRM
    const normalizedLead = {
      contactPerson: validatedData.fullName,
      companyName: validatedData.companyName?.trim() || "Unknown Company",
      email: validatedData.email,
      phone: validatedData.phone || null,
      city: validatedData.city?.trim() || "Unknown",
      // If websiteUrl is empty/missing, provide a fallback "none" to pass Prisma's database non-null check.
      websiteUrl: validatedData.websiteUrl?.trim() || "none",
      source: validatedData.source || "Website",
      niche: validatedData.serviceInterest || "General",
      notes: buildNotes(validatedData),
    };

    console.log('[API/Leads] Forwarding normalized lead to Command Center:', normalizedLead.companyName);

    // Call the internal CRM endpoint
    const crmResponse = await fetch(commandCenterEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-zertura-form-secret': formSecret,
      },
      body: JSON.stringify(normalizedLead),
    });

    if (!crmResponse.ok) {
      const errorText = await crmResponse.text();
      console.error(`[API/Leads] CRM endpoint returned error: ${crmResponse.status} - ${errorText}`);
      return NextResponse.json(
        { success: false, message: 'Something went wrong while submitting your request. Please try again or contact us directly.' },
        { status: crmResponse.status }
      );
    }

    const responseData = await crmResponse.json();

    return NextResponse.json(
      { 
        success: true, 
        message: 'Thanks. Your request has been received. We’ll review your details and get back shortly.',
        leadId: responseData.leadId
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('[API/Leads] Error proxying lead submission:', error);
    return NextResponse.json(
      { success: false, message: 'Something went wrong while submitting your request. Please try again or contact us directly.' },
      { status: 500 }
    );
  }
}

function buildNotes(data: z.infer<typeof leadSchema>): string {
  const notesParts: string[] = [];

  if (data.serviceInterest) {
    notesParts.push(`Service Interest: ${data.serviceInterest}`);
  }
  if (data.budgetRange) {
    notesParts.push(`Budget Range: ${data.budgetRange}`);
  }
  if (data.industry) {
    notesParts.push(`Industry: ${data.industry}`);
  }
  if (data.mainChallenge) {
    notesParts.push(`Main Challenge: ${data.mainChallenge}`);
  }
  if (data.message) {
    notesParts.push(`Message:\n${data.message}`);
  }
  
  notesParts.push(`Original submission source: ${data.source || "Website"}`);

  return notesParts.join("\n\n");
}
