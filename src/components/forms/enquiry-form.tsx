"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { submitEnquiry } from "@/server/actions/forms";
import { enquirySchema, type EnquiryInput, type EnquiryKind } from "@/lib/validations/forms";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface EnquiryFormProps {
  kind: EnquiryKind;
  submitLabel: string;
  /** Shown under the submit button and again once the form is sent. */
  closingText?: string;
  /** Options for the Guest Category field (Inner Circle only). */
  guestCategories?: readonly string[];
  /** "dark" is the premium navy and gold treatment used on the Inner Circle page. */
  variant?: "light" | "dark";
}

const DEFAULT_SUCCESS = "Thank you, we've got your details. Someone from our team will be in touch shortly.";

/**
 * Shared enquiry form. Every form asks for Full Name, Designation,
 * Organisation and Email. The Inner Circle form adds Contact Number and Guest
 * Category; the others add an optional message.
 */
export function EnquiryForm({ kind, submitLabel, closingText, guestCategories = [], variant = "light" }: EnquiryFormProps) {
  const dark = variant === "dark";
  const isInvite = kind === "inner-circle";
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { kind, fullName: "", email: "", company: "", jobTitle: "", phone: "", guestCategory: "", message: "", consent: false },
  });

  const onSubmit = handleSubmit(async (values) => {
    setResult(null);
    const res = await submitEnquiry(values);
    if (!res.ok && res.fieldErrors) {
      for (const [field, msgs] of Object.entries(res.fieldErrors)) {
        if (msgs?.[0]) setError(field as keyof EnquiryInput, { message: msgs[0] });
      }
    }
    setResult(res);
    if (res.ok) reset();
  });

  const input = (hasError: boolean) =>
    cn(
      "h-12 w-full rounded-xl border px-4 text-[0.95rem] outline-none transition",
      dark
        ? "bg-white/[0.06] text-white placeholder:text-white/35 focus:border-gold focus:ring-4 focus:ring-gold/20"
        : "bg-white text-ink placeholder:text-muted/70 focus:border-azure focus:ring-4 focus:ring-azure/15",
      hasError ? "border-saffron-600" : dark ? "border-white/15" : "border-line",
    );
  const id = (name: string) => `${kind}-${name}`;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[1.5rem] p-6 sm:p-8",
        dark
          ? "border border-gold/30 bg-navy-950/80 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.8)] backdrop-blur"
          : "border border-line bg-white shadow-[0_40px_90px_-50px_rgba(10,33,76,0.55)]",
      )}
    >
      <span aria-hidden className={cn("absolute inset-x-0 top-0 h-1", dark ? "bg-gradient-to-r from-transparent via-gold to-transparent" : "bg-tricolor")} />
      <AnimatePresence mode="wait">
        {result?.ok ? (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex min-h-[360px] flex-col items-center justify-center text-center">
            <span className={cn("grid size-16 place-items-center rounded-full", dark ? "bg-gold/15 text-gold-400" : "bg-leaf/10 text-leaf")}>
              <CheckCircle2 className="size-9" />
            </span>
            <h3 className={cn("mt-6 text-2xl font-bold", dark && "text-white")}>Thank you</h3>
            <p className={cn("mt-3 max-w-sm", dark ? "text-white/75" : "text-body")}>{closingText ?? DEFAULT_SUCCESS}</p>
            <Button variant={dark ? "outline-gold" : "outline"} arrow={false} className="mt-8" onClick={() => setResult(null)}>
              Submit another response
            </Button>
          </motion.div>
        ) : (
          <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
            <input type="hidden" {...register("kind")} />
            <Field dark={dark} label="Full Name" id={id("name")} error={errors.fullName?.message}>
              <input id={id("name")} autoComplete="name" placeholder="Your name" className={input(!!errors.fullName)} {...register("fullName")} />
            </Field>
            <Field dark={dark} label="Designation" id={id("title")} error={errors.jobTitle?.message}>
              <input id={id("title")} autoComplete="organization-title" placeholder="Your designation" className={input(!!errors.jobTitle)} {...register("jobTitle")} />
            </Field>
            <Field dark={dark} label="Organisation" id={id("company")} error={errors.company?.message}>
              <input id={id("company")} autoComplete="organization" placeholder="Organisation name" className={input(!!errors.company)} {...register("company")} />
            </Field>
            <Field dark={dark} label="Email" id={id("email")} error={errors.email?.message}>
              <input id={id("email")} type="email" autoComplete="email" placeholder="name@company.com" className={input(!!errors.email)} {...register("email")} />
            </Field>

            {isInvite ? (
              <>
                <Field dark={dark} label="Contact Number" id={id("phone")} error={errors.phone?.message}>
                  <input id={id("phone")} type="tel" autoComplete="tel" placeholder="Contact number" className={input(!!errors.phone)} {...register("phone")} />
                </Field>
                <Field dark={dark} label="Guest Category" id={id("guest")} error={errors.guestCategory?.message}>
                  <div className="relative">
                    <select id={id("guest")} className={cn(input(!!errors.guestCategory), "appearance-none pr-10", dark && "[&>option]:text-ink")} {...register("guestCategory")}>
                      <option value="">Select category</option>
                      {guestCategories.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className={cn("pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2", dark ? "text-white/50" : "text-muted")} />
                  </div>
                </Field>
              </>
            ) : (
              <>
                {/* Sponsorship Enquiry also asks for a phone number. */}
                {kind === "sponsor" && (
                  <Field dark={dark} label="Phone Number" id={id("phone")} error={errors.phone?.message} className="sm:col-span-2">
                    <input id={id("phone")} type="tel" autoComplete="tel" placeholder="Phone number" className={input(!!errors.phone)} {...register("phone")} />
                  </Field>
                )}
                <Field dark={dark} label="Message (optional)" id={id("msg")} error={errors.message?.message} className="sm:col-span-2">
                  <textarea id={id("msg")} rows={3} className={cn(input(false), "h-auto resize-none py-3")} {...register("message")} />
                </Field>
              </>
            )}

            <div className="sm:col-span-2">
              <label className={cn("flex items-start gap-3 text-sm", dark ? "text-white/75" : "text-body")}>
                <input type="checkbox" className={cn("mt-0.5 size-4 shrink-0", dark ? "accent-gold" : "accent-navy")} {...register("consent")} />
                I&apos;m happy for the India GCC Show team to contact me about the event.
              </label>
              {errors.consent?.message && <p className="mt-1.5 text-xs text-saffron-400">{errors.consent.message}</p>}
            </div>

            <div className="flex flex-col gap-3 sm:col-span-2">
              <Button type="submit" size="lg" variant={dark ? "gold" : "cta"} disabled={isSubmitting} className="w-full sm:w-auto sm:self-start">
                {isSubmitting && <Loader2 className="size-5 animate-spin" />}
                {isSubmitting ? "Sending" : submitLabel}
              </Button>
              {closingText && <p className={cn("text-sm", dark ? "text-white/60" : "text-muted")}>{closingText}</p>}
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

function Field({ label, error, id, className, dark, children }: { label: string; error?: string; id: string; className?: string; dark: boolean; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className={cn("mb-1.5 block text-sm font-medium", dark ? "text-white/85" : "text-ink")}>
        {label}
      </label>
      {children}
      {error && <p className={cn("mt-1.5 text-xs", dark ? "text-saffron-400" : "text-saffron-600")}>{error}</p>}
    </div>
  );
}
