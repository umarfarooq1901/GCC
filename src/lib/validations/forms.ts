import { z } from "zod";

export const INTEREST_ROLES = [
  { value: "delegate", label: "Delegate" },
  { value: "exhibitor", label: "Exhibitor" },
  { value: "sponsor", label: "Sponsor" },
  { value: "speaker", label: "Speaker" },
  { value: "partner", label: "Partner or media" },
] as const;

export type InterestRole = (typeof INTEREST_ROLES)[number]["value"];

const roleValues = INTEREST_ROLES.map((r) => r.value) as [InterestRole, ...InterestRole[]];

const FREE_MAIL = /@(gmail|yahoo|hotmail|outlook|live|icloud|aol|proton(mail)?|rediffmail)\./i;

/** Phone number: optional leading +, then 7–20 digits, spaces, brackets or dashes. */
const PHONE = /^\+?[\d\s()-]{7,20}$/;
const phoneField = z.string().trim().regex(PHONE, "Please enter your phone number");

export const registerInterestSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(120),
  email: z
    .string()
    .trim()
    .pipe(z.email("Please enter a valid email address"))
    .refine((v) => !FREE_MAIL.test(v), "Please use your work email"),
  company: z.string().trim().min(2, "Please enter your company").max(160),
  jobTitle: z.string().trim().min(2, "Please enter your job title").max(160),
  phone: phoneField,
  role: z.enum(roleValues, { message: "Please choose how you'd like to take part" }),
  wantsBrochure: z.boolean(),
  message: z.string().trim().max(1000),
  consent: z.boolean().refine((v) => v, "Please agree so we can contact you"),
});

export type RegisterInterestInput = z.infer<typeof registerInterestSchema>;

/** The enquiry forms on the Exhibition, Conference, Sponsors, Inner Circle and GCC Connect pages. */
export const ENQUIRY_KINDS = ["exhibitor", "speaker", "sponsor", "inner-circle", "gcc-connect"] as const;
export type EnquiryKind = (typeof ENQUIRY_KINDS)[number];

export const enquirySchema = z
  .object({
    kind: z.enum(ENQUIRY_KINDS),
    fullName: z.string().trim().min(2, "Please enter your full name").max(120),
    email: z
      .string()
      .trim()
      .pipe(z.email("Please enter a valid email address"))
      .refine((v) => !FREE_MAIL.test(v), "Please use your work email"),
    company: z.string().trim().min(2, "Please enter your organisation").max(160),
    jobTitle: z.string().trim().min(2, "Please enter your designation").max(160),
    phone: z.string().trim().max(30),
    guestCategory: z.string().trim().max(60),
    message: z.string().trim().max(1000),
    consent: z.boolean().refine((v) => v, "Please agree so we can contact you"),
  })
  .superRefine((v, ctx) => {
    // Every enquiry form asks for a phone number.
    if (!PHONE.test(v.phone)) ctx.addIssue({ code: "custom", path: ["phone"], message: "Please enter your phone number" });
    // The Inner Circle invitation form also asks for a guest category.
    if (v.kind !== "inner-circle") return;
    if (!v.guestCategory) ctx.addIssue({ code: "custom", path: ["guestCategory"], message: "Please choose a guest category" });
  });

export type EnquiryInput = z.infer<typeof enquirySchema>;

/** "Grow Your Business" page: sponsorship and exhibition enquiries. */
export const BUSINESS_ENQUIRY_TYPES = ["Exhibition Enquiry", "Sponsorship Enquiry"] as const;
export type BusinessEnquiryType = (typeof BUSINESS_ENQUIRY_TYPES)[number];

export const businessEnquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(120),
  company: z.string().trim().min(2, "Please enter your company name").max(160),
  jobTitle: z.string().trim().min(2, "Please enter your designation").max(160),
  email: z
    .string()
    .trim()
    .pipe(z.email("Please enter a valid email address"))
    .refine((v) => !FREE_MAIL.test(v), "Please use your official email address"),
  phone: phoneField,
  website: z
    .string()
    .trim()
    .max(200)
    .refine((v) => !v || /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(v), "Please enter a valid website"),
  enquiryType: z.enum(BUSINESS_ENQUIRY_TYPES, { message: "Please choose an enquiry type" }),
  message: z.string().trim().max(2000),
});

export type BusinessEnquiryInput = z.infer<typeof businessEnquirySchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().pipe(z.email("Please enter a valid email address")),
  /** Optional here: the footer sign-up only needs an email. */
  phone: z.string().trim().refine((v) => !v || PHONE.test(v), "Please enter a valid phone number"),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;

export type ActionResult = { ok: true; message: string } | { ok: false; message: string; fieldErrors?: Record<string, string[]> };
