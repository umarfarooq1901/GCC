import { Resend } from "resend";

/**
 * Sends form submissions by email through Resend (https://resend.com).
 *
 * Environment variables (Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY  required. API key from resend.com/api-keys ("Sending access" is enough).
 *   MAIL_FROM       optional sender, on a domain verified in Resend.
 *                   Defaults to DEFAULT_FROM.
 *   ENQUIRY_TO      optional recipient(s), comma separated. Defaults to DEFAULT_RECIPIENT.
 */
export const DEFAULT_RECIPIENT = "Mohammed@aayera.com";
const DEFAULT_FROM = "India GCC Show <forms@indiagccshow.com>";

export interface SubmissionEmail {
  /** Category shown at the start of the subject line, e.g. "Sponsorship Enquiry". */
  category: string;
  /** Short subject detail, e.g. "Jane Doe, Acme". */
  summary: string;
  /** Label/value pairs, in display order. Empty values are skipped. */
  fields: [label: string, value: string | undefined][];
  /** The submitter's email, so the team can reply directly. */
  replyTo?: string;
}

let client: Resend | null = null;

function getClient() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  client ??= new Resend(key);
  return client;
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Emails a submission to the team. Returns true when it was sent.
 * Without RESEND_API_KEY it logs the submission and returns true in
 * development, but false in production so a lead is never silently lost.
 */
export async function sendSubmissionEmail({ category, summary, fields, replyTo }: SubmissionEmail): Promise<boolean> {
  const rows = fields.filter(([, v]) => v && v.trim()) as [string, string][];
  const subject = `[${category}] ${summary}`.replace(/[\r\n]+/g, " ").slice(0, 200);
  const receivedAt = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });

  const text = [`New ${category} from the India GCC Show website`, "", ...rows.map(([k, v]) => `${k}: ${v}`), "", `Received: ${receivedAt} IST`].join("\n");
  const html = `
    <div style="font-family:Arial,sans-serif;font-size:14px;color:#0a214c">
      <h2 style="margin:0 0 12px">New ${escapeHtml(category)}</h2>
      <p style="margin:0 0 16px;color:#555">Submitted on the India GCC Show website · ${escapeHtml(receivedAt)} IST</p>
      <table cellpadding="8" style="border-collapse:collapse;max-width:640px">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="border:1px solid #e3e8f0;background:#f5f7fb;font-weight:bold;white-space:nowrap;vertical-align:top">${escapeHtml(k)}</td><td style="border:1px solid #e3e8f0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
          )
          .join("")}
      </table>
    </div>`;

  const resend = getClient();
  if (!resend) {
    console.warn(`[mail] RESEND_API_KEY is not set, ${category} was not emailed.`, { subject, rows });
    return process.env.NODE_ENV !== "production";
  }

  try {
    const { error } = await resend.emails.send({
      from: process.env.MAIL_FROM || DEFAULT_FROM,
      to: (process.env.ENQUIRY_TO || DEFAULT_RECIPIENT).split(",").map((s) => s.trim()).filter(Boolean),
      replyTo,
      subject,
      text,
      html,
    });
    if (error) {
      console.error(`[mail] Resend rejected ${category}`, error);
      return false;
    }
    return true;
  } catch (err) {
    console.error(`[mail] Failed to send ${category}`, err);
    return false;
  }
}
