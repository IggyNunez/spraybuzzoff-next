import type { LeadFormData } from "@/types";

/* ── Lead rescue email ──
 * The lead form's only destination is GorillaDesk. When that write fails the
 * visitor is told to call us and the submission survives nowhere but a server
 * log, so the lead is lost. This mails the full submission to the ops inbox
 * instead.
 *
 * Uses Resend's REST API directly - the same service and verified sending
 * domain the SEO automation scripts already use (seo-stack.config.mjs), so
 * there is no new dependency and no second email vendor to maintain.
 *
 * This must never throw. A failed rescue cannot be allowed to replace the
 * original CRM error the caller is already handling.
 */

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const SEND_TIMEOUT_MS = 5_000;

const FROM = process.env.LEAD_ALERT_FROM || "Buzz Off Ops <ops@email.plaintalk.dev>";
const TO = process.env.LEAD_ALERT_TO || "dev@ignacionunez.dev";
// Same env name the SEO digest uses for an optional client-facing copy.
const CC = process.env.LEAD_INBOX_CC || null;
// A screened-out pitch goes to dev only, never the client.
const FILTERED_TO = "dev@ignacionunez.dev";

function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function row(label: string, value: string | undefined): string {
  if (!value) return "";
  return `<tr>
    <td style="padding:6px 14px 6px 0;color:#6B7B6E;font:600 13px system-ui,sans-serif;white-space:nowrap;vertical-align:top">${esc(label)}</td>
    <td style="padding:6px 0;color:#1C2B1E;font:400 14px system-ui,sans-serif">${esc(value).replace(/\n/g, "<br>")}</td>
  </tr>`;
}

function buildHtml(lead: LeadFormData, reason: string, submittedAt: string, filtered: boolean): string {
  const banner = filtered
    ? `<p style="margin:0;font-weight:700;font-size:15px">Screened out as a sales pitch, not sent to GorillaDesk</p>
    <p style="margin:4px 0 0;font-size:13px;opacity:.9">AI reason: ${esc(reason)}. If this is a real customer, add them manually.</p>`
    : `<p style="margin:0;font-weight:700;font-size:15px">Lead did NOT reach GorillaDesk</p>
    <p style="margin:4px 0 0;font-size:13px;opacity:.9">This email is the only copy. Add the customer manually.</p>`;
  return `<div style="max-width:620px;margin:0 auto;font-family:system-ui,sans-serif">
  <div style="background:${filtered ? "#6B7B6E" : "#B3261E"};color:#fff;padding:16px 20px;border-radius:10px 10px 0 0">
    ${banner}
  </div>
  <div style="border:1px solid #E3E7E4;border-top:none;border-radius:0 0 10px 10px;padding:20px">
    <table style="border-collapse:collapse;width:100%">
      ${row("Name", `${lead.firstName} ${lead.lastName}`.trim())}
      ${row("Email", lead.email)}
      ${row("Phone", lead.phone)}
      ${row("Address", lead.address)}
      ${row("Service", lead.service)}
      ${row("Referral", lead.referral)}
      ${row("Message", lead.message)}
      ${row("Submitted", submittedAt)}
    </table>
    <p style="margin:18px 0 0;padding-top:14px;border-top:1px solid #E3E7E4;color:#6B7B6E;font-size:12px">
      Reason: ${esc(reason)}
    </p>
  </div>
</div>`;
}

function buildText(lead: LeadFormData, reason: string, submittedAt: string, filtered: boolean): string {
  const lines = [
    filtered
      ? `SCREENED OUT AS A SALES PITCH, not sent to GorillaDesk. AI reason: ${reason}`
      : "LEAD DID NOT REACH GORILLADESK - this email is the only copy.",
    "",
    `Name: ${lead.firstName} ${lead.lastName}`.trim(),
    `Email: ${lead.email}`,
  ];
  if (lead.phone) lines.push(`Phone: ${lead.phone}`);
  if (lead.address) lines.push(`Address: ${lead.address}`);
  if (lead.service) lines.push(`Service: ${lead.service}`);
  if (lead.referral) lines.push(`Referral: ${lead.referral}`);
  if (lead.message) lines.push(`Message: ${lead.message}`);
  lines.push(`Submitted: ${submittedAt}`, "", `Reason: ${reason}`);
  return lines.join("\n");
}

/**
 * Mails a lead that failed to reach the CRM.
 * Returns true only if Resend accepted the message, so the caller can tell the
 * visitor we have their details instead of asking them to call.
 * With `filtered`, it is instead the dev-only copy of a screened-out pitch.
 */
export async function sendLeadRescueEmail(
  lead: LeadFormData,
  reason: string,
  filtered = false
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Loud on purpose: without this key a CRM outage silently drops leads.
    console.error(
      "[/api/lead] RESEND_API_KEY not set - lead could not be rescued and is LOST:",
      JSON.stringify(lead)
    );
    return false;
  }

  const submittedAt = new Date().toLocaleString("en-US", {
    timeZone: "America/Los_Angeles",
  });

  try {
    const res = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM,
        to: [filtered ? FILTERED_TO : TO],
        ...(CC && !filtered ? { cc: [CC] } : {}),
        reply_to: lead.email,
        subject: filtered
          ? `[FILTERED] Sales pitch screened out - ${lead.firstName} ${lead.lastName}`.trim()
          : `Lead not saved to CRM - ${lead.firstName} ${lead.lastName}`.trim(),
        html: buildHtml(lead, reason, submittedAt, filtered),
        text: buildText(lead, reason, submittedAt, filtered),
      }),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    });

    if (!res.ok) {
      console.error(
        "[/api/lead] Rescue email rejected by Resend:",
        res.status,
        await res.text().catch(() => ""),
        "LOST LEAD:",
        JSON.stringify(lead)
      );
      return false;
    }

    if (!filtered) console.warn("[/api/lead] CRM write failed; lead rescued by email.", reason);
    return true;
  } catch (err) {
    console.error(
      "[/api/lead] Rescue email threw - lead is LOST:",
      err,
      JSON.stringify(lead)
    );
    return false;
  }
}

/* ── Lead copy for the client dashboard ──
 * Every real lead, also mailed as plain "Key: value" lines so the Apps Script
 * dashboard (plaintalkdev tools/client-dashboard-spraybuzzoff) can count it. It
 * reads from:leads@email.plaintalk.dev subject:"New inquiry", so keep the sender,
 * the subject prefix and the line labels in step with its parseLead().
 * Never throws: the dashboard copy must not cost or delay the lead.
 */
export function leadCity(address: string | undefined): string {
  const parts = (address || "").split(",").map((p) => p.trim()).filter(Boolean);
  // "1 Main St, Upland, CA 91786" or "1 Main St, Upland"
  return parts.length >= 3 ? parts[parts.length - 2] : parts.length === 2 ? parts[1] : "";
}

export async function sendLeadCopy(lead: LeadFormData): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return;
  const name = `${lead.firstName} ${lead.lastName}`.trim();
  const city = leadCity(lead.address);
  const lines = [
    `Name: ${name}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone || ""}`,
    `Address: ${lead.address || ""}`,
    `Service: ${lead.service || ""}`,
    `Heard about us: ${lead.referral || ""}`,
    `Message: ${(lead.message || "").replace(/\s*\n\s*/g, " ")}`,
    "",
    `Received: ${new Date().toISOString()}`,
  ];
  try {
    const res = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Buzz Off Leads <leads@email.plaintalk.dev>",
        to: ["dev@ignacionunez.dev"],
        reply_to: lead.email,
        subject: `New inquiry · ${name}${city ? `, ${city}` : ""}`,
        text: lines.join("\n"),
      }),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    });
    if (!res.ok) console.error("[/api/lead] lead copy rejected by Resend:", res.status);
  } catch (err) {
    console.error("[/api/lead] lead copy failed:", err);
  }
}
