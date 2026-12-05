import { Sparkles } from "lucide-react";
import { NEWS_PAGE } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { OverlapPanel } from "@/components/shared/page-blocks";

export const metadata = pageMetadata("news");

export default function Page() {
  return (
    <>
      <PageHero routeKey="news" heading={NEWS_PAGE.headline} description={null} />
      <OverlapPanel className="text-center">
        <span className="bg-cta animate-float mx-auto grid size-20 place-items-center rounded-[1.5rem] text-white shadow-[0_24px_50px_-20px_rgba(232,134,20,0.8)]">
          <Sparkles className="size-9" strokeWidth={1.6} />
        </span>
        <div className="mx-auto mt-6 max-w-2xl space-y-3 text-[1.05rem] leading-relaxed">
          {NEWS_PAGE.body.map((p, i) => (
            <p key={p.slice(0, 40)} className={i === 0 ? "font-display text-lg font-semibold text-ink sm:text-xl" : undefined}>
              {p}
            </p>
          ))}
        </div>
        <p className="mt-6 font-display text-lg font-bold text-saffron-600">{NEWS_PAGE.footer}</p>
      </OverlapPanel>
    </>
  );
}
