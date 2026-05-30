/**
 * This module handles sending lead data to the Zetura Command Center CRM.
 * It is currently set up as a placeholder that will be connected to the real
 * Command Center API endpoint in the future.
 */

export interface LeadData {
  fullName: string;
  companyName?: string;
  email: string;
  phone?: string;
  city?: string;
  websiteUrl?: string;
  serviceInterest?: string;
  budgetRange?: string;
  message?: string;
  source?: string;
}

export async function submitLeadToCommandCenter(data: LeadData) {
  console.log("Submitting lead to local proxy: ", data);
  
  const response = await fetch('/api/leads', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to submit lead');
  }
  
  return await response.json();
}

