import nodemailer, { type Transporter } from "nodemailer";

/**
 * Sends form submissions by email over SMTP.
 *
 * Environment variables (set them in Vercel → Project → Settings → Environment Variables):
 *   SMTP_HOST      e.g. smtp.gmail.com, smtp.office365.com, smtpout.secureserver.net
 *   SMTP_PORT      465 (SSL) or 587 (STARTTLS). Defaults to 465.
 *   SMTP_USER      the mailbox that sends the emails
 *   SMTP_PASS      its password or app password
 *   MAIL_FROM      optional "From" address, defaults to SMTP_USER
 *   ENQUIRY_TO     optional recipient(s), comma separated. Defaults to DEFAULT_RECIPIENT.
 */
export const DEFAULT_RECIPIENT = "Mohammed@aayera.com";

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

let transporter: Transporter | null = null;

function getTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  if (!transporter) {
    const port = Number(SMTP_PORT) || 465;
    transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
  }
  return transporter;
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Emails a submission to the team. Returns true when it was sent.
 * Without SMTP settings it logs the submission and returns true in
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

  const transport = getTransporter();
  if (!transport) {
    console.warn(`[mail] SMTP is not configured, ${category} was not emailed.`, { subject, rows });
    return process.env.NODE_ENV !== "production";
  }

  try {
    await transport.sendMail({
      from: process.env.MAIL_FROM || process.env.SMTP_USER,
      to: process.env.ENQUIRY_TO || DEFAULT_RECIPIENT,
      replyTo,
      subject,
      text,
      html,
    });
    return true;
  } catch (err) {
    console.error(`[mail] Failed to send ${category}`, err);
    return false;
  }
}
