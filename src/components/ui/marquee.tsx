import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  /**
   * Items to scroll. Pass a function to render the visual copy differently:
   * it receives `true` for the duplicate, e.g. to set `tabIndex={-1}` on
   * interactive items so keyboard users only meet each one once.
   */
  children: ReactNode | ((isClone: boolean) => ReactNode);
  reverse?: boolean;
  /** Seconds for one full loop. */
  duration?: number;
  className?: string;
  pauseOnHover?: boolean;
  /** Layout for each copy of the items (alignment, gap and trailing pad). */
  itemsClassName?: string;
}

/**
 * Infinite horizontal ticker (pure CSS). Content is rendered twice and the
 * track slides by exactly half its width, so the loop is seamless.
 */
export function Marquee({ children, reverse, duration = 45, className, pauseOnHover = true, itemsClassName = "items-center gap-5 pr-5" }: MarqueeProps) {
  const render = (isClone: boolean) => (typeof children === "function" ? children(isClone) : children);
  return (
    <div className={cn("group/marquee mask-fade-x relative flex overflow-hidden", className)}>
      <div
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
        className={cn(
          "flex w-max shrink-0",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
          pauseOnHover && "group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused]",
        )}
      >
        <div className={cn("flex shrink-0", itemsClassName)}>{render(false)}</div>
        <div aria-hidden className={cn("flex shrink-0", itemsClassName)}>
          {render(true)}
        </div>
      </div>
    </div>
  );
}
