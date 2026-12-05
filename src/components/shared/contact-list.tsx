import { Mail, Phone } from "lucide-react";
import { CONTACTS } from "@/config/site";
import { cn } from "@/lib/utils";

/** The "Get in touch" contacts: one block per enquiry type, each with email and (where given) phone. */
export function ContactList({ variant = "compact", className }: { variant?: "compact" | "cards"; className?: string }) {
  const cards = variant === "cards";
  return (
    <ul className={cn(cards ? "grid gap-4 md:grid-cols-3" : "space-y-4", className)}>
      {CONTACTS.map((c) => (
        <li key={c.email} className={cn(cards && "rounded-[1.25rem] border border-line bg-white p-6 shadow-[0_20px_50px_-40px_rgba(10,33,76,0.6)]")}>
          <p className={cn("font-display font-bold text-navy", cards ? "text-lg" : "text-sm")}>{c.label}</p>
          <a href={`mailto:${c.email}`} className={cn("mt-1.5 flex items-center gap-2.5 break-all text-ink transition-colors hover:text-saffron-600", cards ? "text-base" : "text-[0.95rem]")}>
            <Mail className="size-4 shrink-0 text-saffron-600" />
            {c.email}
          </a>
          {c.phone && (
            <a href={`tel:${c.phone}`} className={cn("mt-1 flex items-center gap-2.5 text-ink transition-colors hover:text-saffron-600", cards ? "text-base" : "text-[0.95rem]")}>
              <Phone className="size-4 shrink-0 text-saffron-600" />
              {c.phone}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
