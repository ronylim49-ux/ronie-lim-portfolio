import { Asterisk } from "lucide-react";
import { cn } from "@/lib/cn";

type MarqueeProps = {
  items: string[];
  className?: string;
  slow?: boolean;
};

/**
 * A full-bleed type ticker. The list is duplicated once so the loop is
 * seamless; the duplicate is hidden from assistive technology.
 */
export function Marquee({ items, className, slow = false }: MarqueeProps) {
  const renderRow = (duplicate: boolean) => (
    <div
      aria-hidden={duplicate ? "true" : undefined}
      className="flex shrink-0 items-center"
      key={duplicate ? "dup" : "main"}
    >
      {items.map((item) => (
        <span key={`${duplicate ? "d" : "m"}-${item}`} className="flex items-center">
          <span className="whitespace-nowrap px-6 font-display text-[26px] leading-none tracking-[-0.01em] sm:px-8 sm:text-[30px]">
            {item}
          </span>
          <Asterisk className="size-4 shrink-0 text-accent-bright sm:size-[18px]" strokeWidth={1.6} />
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={cn(
        "group/marquee relative flex select-none overflow-hidden border-y border-ink bg-ink py-5 text-cream",
        className,
      )}
    >
      <div
        className={cn(
          "flex w-max will-change-transform",
          slow ? "marquee-slow" : "marquee-track",
        )}
      >
        {renderRow(false)}
        {renderRow(true)}
      </div>
      {/* Soft edge fades so words don't cut off harshly */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-ink to-transparent sm:w-28" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-ink to-transparent sm:w-28" />
    </div>
  );
}
