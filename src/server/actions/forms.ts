"use server";

import { z } from "zod";
import {
  businessEnquirySchema,
  enquirySchema,
  INTEREST_ROLES,
  newsletterSchema,
  registerInterestSchema,
  type ActionResult,
  type BusinessEnquiryInput,
  type EnquiryInput,
  type EnquiryKind,
  type NewsletterInput,
  type RegisterInterestInput,
} from "@/lib/validations/forms";
import { DEFAULT_RECIPIENT, sendSubmissionEmail } from "@/server/mail";

/**
 * Server actions for the public forms. Input is always re-validated on the
 * server with the same zod schema the client uses, then emailed to the team
 * (see src/server/mail.ts for the SMTP settings).
 */

const SEND_FAILED = `Sorry, we couldn't send your details just now. Please try again, or email us at ${DEFAULT_RECIPIENT}.`;

const invalid = (error: z.ZodError): ActionResult => ({
  ok: false,
  message: "Please check the highlighted fields.",
  fieldErrors: z.flattenError(error).fieldErrors,
});

export async function submitRegisterInterest(input: RegisterInterestInput): Promise<ActionResult> {
  const parsed = registerInterestSchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  const d = parsed.data;

  const sent = await sendSubmissionEmail({
    category: "Delegate Registration",
    summary: `${d.fullName}, ${d.company}`,
    replyTo: d.email,
    fields: [
      ["Full Name", d.fullName],
      ["Job Title", d.jobTitle],
      ["Company", d.company],
      ["Email", d.email],
      ["Phone Number", d.phone],
      ["Taking part as", INTEREST_ROLES.find((r) => r.value === d.role)?.label],
      ["Wants brochure", d.wantsBrochure ? "Yes" : "No"],
      ["Message", d.message],
    ],
  });
  if (!sent) return { ok: false, message: SEND_FAILED };

  const first = d.fullName.split(" ")[0];
  return { ok: true, message: `Thanks ${first}, we've got your details. Someone from our team will be in touch shortly.` };
}

const ENQUIRY_CATEGORY: Record<EnquiryKind, string> = {
  exhibitor: "Exhibitor Enquiry",
  speaker: "Speaker Inquiry",
  sponsor: "Sponsorship Enquiry",
  "inner-circle": "GCC Inner Circle Invitation Request",
  "gcc-connect": "GCC Connect Enquiry",
};

/** Enquiry forms. The client shows its own page-specific confirmation text on success. */
export async function submitEnquiry(input: EnquiryInput): Promise<ActionResult> {
  const parsed = enquirySchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  const d = parsed.data;

  const sent = await sendSubmissionEmail({
    category: ENQUIRY_CATEGORY[d.kind],
    summary: `${d.fullName}, ${d.company}`,
    replyTo: d.email,
    fields: [
      ["Full Name", d.fullName],
      ["Designation", d.jobTitle],
      ["Organisation", d.company],
      ["Email", d.email],
      ["Phone Number", d.phone],
      ["Guest Category", d.guestCategory],
      ["Message", d.message],
    ],
  });
  return sent ? { ok: true, message: "" } : { ok: false, message: SEND_FAILED };
}

/** "Grow Your Business" form. The subject is tagged with the chosen Enquiry Type. */
export async function submitBusinessEnquiry(input: BusinessEnquiryInput): Promise<ActionResult> {
  const parsed = businessEnquirySchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  const d = parsed.data;

  const sent = await sendSubmissionEmail({
    category: d.enquiryType,
    summary: `${d.fullName}, ${d.company}`,
    replyTo: d.email,
    fields: [
      ["Enquiry Type", d.enquiryType],
      ["Full Name", d.fullName],
      ["Company Name", d.company],
      ["Designation", d.jobTitle],
      ["Official Email", d.email],
      ["Phone Number", d.phone],
      ["Company Website", d.website],
      ["Message / Additional Requirements", d.message],
    ],
  });
  return sent ? { ok: true, message: "" } : { ok: false, message: SEND_FAILED };
}

export async function subscribeNewsletter(input: NewsletterInput): Promise<ActionResult> {
  const parsed = newsletterSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid email" };

  const sent = await sendSubmissionEmail({
    category: "Newsletter Subscription",
    summary: parsed.data.email,
    replyTo: parsed.data.email,
    fields: [
      ["Email", parsed.data.email],
      ["Phone Number", parsed.data.phone],
    ],
  });
  if (!sent) return { ok: false, message: SEND_FAILED };
  return { ok: true, message: "You're on the list. We'll send speaker and event news as it lands." };
}
