import Link from "next/link";
import { ChevronsRight, Megaphone } from "lucide-react";
import { EARLY_BIRD_BANNER as B } from "@/content/home";
import { ROUTES } from "@/config/routes";
import { Marquee } from "@/components/ui/marquee";

const MESSAGE = `${B.label} ${B.before} ${B.highlight} ${B.after}`;

/** One copy of the offer: megaphone, bold label, "15% OFF" pill, details. */
function Offer() {
  return (
    <span className="inline-flex items-center gap-3 text-sm whitespace-nowrap text-white sm:text-[0.95rem]">
      <span className="bg-cta grid size-7 shrink-0 place-items-center rounded-full shadow-[0_0_18px_rgba(245,163,58,0.55)]">
        <Megaphone className="size-3.5 -rotate-12" strokeWidth={2.4} />
      </span>
      <span className="font-display font-extrabold tracking-wide">{B.label}</span>
      <span>{B.before}</span>
      <span className="bg-cta rounded-full px-3 py-0.5 font-display text-base font-extrabold text-white shadow-[0_6px_18px_-6px_rgba(232,134,20,0.9)] ring-2 ring-saffron-400/40 sm:text-lg">
        {B.highlight}
      </span>
      <span className="font-medium">{B.after}</span>
    </span>
  );
}

/**
 * Early bird announcement: a full-width ticker above the header that scrolls
 * right to left and links to the exhibition & sponsorship enquiry page.
 */
export function EarlyBirdBanner() {
  return (
    <Link
      href={ROUTES.growBusiness.path}
      aria-label={`${MESSAGE} Go to the exhibition and sponsorship enquiry page.`}
      className="group relative flex h-11 items-center overflow-hidden bg-[linear-gradient(90deg,var(--color-navy-950),var(--color-navy)_45%,#123a7a)] sm:h-12"
    >
      <span aria-hidden className="bg-tricolor absolute inset-x-0 bottom-0 h-[2px]" />
      <ChevronsRight aria-hidden className="relative z-10 ml-3 hidden size-5 shrink-0 text-saffron-400 sm:block" />
      <Marquee duration={40} className="min-w-0 flex-1" itemsClassName="items-center gap-16 pr-16">
        <Offer />
        <Offer />
      </Marquee>
      <ChevronsRight aria-hidden className="relative z-10 mr-3 hidden size-5 shrink-0 text-saffron-400 transition-transform group-hover:translate-x-0.5 sm:block" />
    </Link>
  );
}
