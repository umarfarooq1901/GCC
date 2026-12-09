"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { submitBusinessEnquiry } from "@/server/actions/forms";
import { BUSINESS_ENQUIRY_TYPES, businessEnquirySchema, type BusinessEnquiryInput, type BusinessEnquiryType } from "@/lib/validations/forms";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const EMPTY: BusinessEnquiryInput = {
  fullName: "",
  company: "",
  jobTitle: "",
  email: "",
  phone: "",
  website: "",
  // No type is chosen until the visitor picks one; the schema rejects the empty value.
  enquiryType: "" as BusinessEnquiryType,
  message: "",
};

/** "Grow Your Business" sponsorship and exhibition enquiry form. */
export function BusinessEnquiryForm({ submitLabel, confirmation }: { submitLabel: string; confirmation: string }) {
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BusinessEnquiryInput>({ resolver: zodResolver(businessEnquirySchema), defaultValues: EMPTY });

  const onSubmit = handleSubmit(async (values) => {
    setResult(null);
    const res = await submitBusinessEnquiry(values);
    if (!res.ok && res.fieldErrors) {
      for (const [field, msgs] of Object.entries(res.fieldErrors)) {
        if (msgs?.[0]) setError(field as keyof BusinessEnquiryInput, { message: msgs[0] });
      }
    }
    setResult(res);
    if (res.ok) reset(EMPTY);
  });

  const input = (hasError: boolean) =>
    cn(
      "h-12 w-full rounded-xl border bg-white px-4 text-[0.95rem] text-ink outline-none transition placeholder:text-muted/70 focus:border-azure focus:ring-4 focus:ring-azure/15",
      hasError ? "border-saffron-600" : "border-line",
    );

  return (
    <div className="relative overflow-hidden rounded-[1.5rem] border border-line bg-white p-6 shadow-[0_40px_90px_-50px_rgba(10,33,76,0.55)] sm:p-8">
      <span aria-hidden className="bg-tricolor absolute inset-x-0 top-0 h-1" />
      <AnimatePresence mode="wait">
        {result?.ok ? (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex min-h-[420px] flex-col items-center justify-center text-center">
            <span className="grid size-16 place-items-center rounded-full bg-leaf/10 text-leaf">
              <CheckCircle2 className="size-9" />
            </span>
            <h3 className="mt-6 text-2xl font-bold">Thank you</h3>
            <p className="mt-3 max-w-sm text-body">{confirmation}</p>
            <Button variant="outline" arrow={false} className="mt-8" onClick={() => setResult(null)}>
              Submit another enquiry
            </Button>
          </motion.div>
        ) : (
          <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
            <Field label="Full Name" id="gyb-name" error={errors.fullName?.message}>
              <input id="gyb-name" autoComplete="name" placeholder="Your name" className={input(!!errors.fullName)} {...register("fullName")} />
            </Field>
            <Field label="Company Name" id="gyb-company" error={errors.company?.message}>
              <input id="gyb-company" autoComplete="organization" placeholder="Company name" className={input(!!errors.company)} {...register("company")} />
            </Field>
            <Field label="Designation" id="gyb-title" error={errors.jobTitle?.message}>
              <input id="gyb-title" autoComplete="organization-title" placeholder="Your designation" className={input(!!errors.jobTitle)} {...register("jobTitle")} />
            </Field>
            <Field label="Official Email Address" id="gyb-email" error={errors.email?.message}>
              <input id="gyb-email" type="email" autoComplete="email" placeholder="name@company.com" className={input(!!errors.email)} {...register("email")} />
            </Field>
            <Field label="Contact Number" id="gyb-phone" error={errors.phone?.message}>
              <input id="gyb-phone" type="tel" autoComplete="tel" placeholder="Contact number" className={input(!!errors.phone)} {...register("phone")} />
            </Field>
            <Field label="Company Website" id="gyb-website" error={errors.website?.message} optional>
              <input id="gyb-website" type="url" inputMode="url" autoComplete="url" placeholder="www.company.com" className={input(!!errors.website)} {...register("website")} />
            </Field>
            <Field label="Enquiry Type" id="gyb-type" error={errors.enquiryType?.message} className="sm:col-span-2">
              <div className="relative">
                <select id="gyb-type" aria-required className={cn(input(!!errors.enquiryType), "appearance-none pr-10")} {...register("enquiryType")}>
                  <option value="">Select enquiry type</option>
                  {BUSINESS_ENQUIRY_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" />
              </div>
            </Field>
            <Field label="Message / Additional Requirements" id="gyb-msg" error={errors.message?.message} className="sm:col-span-2" optional>
              <textarea id="gyb-msg" rows={4} className={cn(input(!!errors.message), "h-auto resize-none py-3")} {...register("message")} />
            </Field>

            <div className="flex flex-col gap-3 sm:col-span-2">
              <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto sm:self-start">
                {isSubmitting && <Loader2 className="size-5 animate-spin" />}
                {isSubmitting ? "Sending" : submitLabel}
              </Button>
              {result && !result.ok && (
                <p role="alert" className="text-sm text-saffron-600">
                  {result.message}
                </p>
              )}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, error, id, className, optional, children }: { label: string; error?: string; id: string; className?: string; optional?: boolean; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
        {optional ? <span className="ml-1 font-normal text-muted">(optional)</span> : <span aria-hidden className="ml-0.5 text-saffron-600">*</span>}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-saffron-600">{error}</p>}
    </div>
  );
}
