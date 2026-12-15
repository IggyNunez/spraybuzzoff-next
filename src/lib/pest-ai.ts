import type { LeadFormData } from "@/types";

/**
 * Sends each website lead to Pest AI (the client's AI follow-up tool, built on
 * LeadConnector). The webhook URL is a write credential and this repo is
 * public, so it lives only in the PEST_AI_WEBHOOK_URL env var. Unset means off.
 *
 * Never throws: Pest AI is a copy, GorillaDesk and the rescue email remain the
 * record, so a Pest AI outage must not cost or delay the lead.
 */
export async function sendToPestAi(lead: LeadFormData): Promise<void> {
  const url = process.env.PEST_AI_WEBHOOK_URL;
  if (!url) return;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        first_name: lead.firstName,
        last_name: lead.lastName,
        email: lead.email,
        phone: lead.phone ?? "",
        address: lead.address ?? "",
        service: lead.service ?? "",
        message: lead.message ?? "",
        referral: lead.referral ?? "",
        source: "spraybuzzoff.com contact form",
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) console.error("[pest-ai] webhook returned", res.status);
  } catch (err) {
    console.error("[pest-ai] webhook failed:", err);
  }
}
