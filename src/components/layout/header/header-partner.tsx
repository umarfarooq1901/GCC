import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/config/routes";
import { INDUSTRY_PARTNERS } from "@/content/partners";
import { cn } from "@/lib/utils";

/**
 * Industrial partner (BCIC) beside the main logo in the top bar, set off by a
 * divider with a small label. Hidden on tablet widths (md–lg), where the two
 * header buttons already fill the bar; the label also drops out at 1280–1400px,
 * where the dates/location strip appears and space is tight.
 */
export function HeaderPartner({ compact }: { compact: boolean }) {
  const partner = INDUSTRY_PARTNERS[0];
  if (!partner) return null;
  return (
    <Link
      href={ROUTES.industryPartners.path}
      aria-label={`${partner.label ?? "Industrial Partner"}: ${partner.name}`}
      className="group flex shrink-0 items-center gap-3 border-l border-line pl-3 sm:gap-4 sm:pl-5 md:hidden lg:flex"
    >
      <span className="hidden flex-col leading-tight sm:flex xl:max-[1399px]:hidden">
        <span className="text-[0.65rem] font-medium tracking-[0.14em] text-muted uppercase">Industrial</span>
        <span className="text-[0.65rem] font-medium tracking-[0.14em] text-muted uppercase">Partner</span>
      </span>
      <Image
        src={partner.logo}
        alt={partner.name}
        width={612}
        height={400}
        sizes="90px"
        className={cn("w-auto transition-[height,transform] duration-300 group-hover:scale-105", compact ? "h-8 lg:h-9" : "h-9 lg:h-12")}
      />
    </Link>
  );
}
