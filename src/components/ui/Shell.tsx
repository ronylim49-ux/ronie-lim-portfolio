import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type ShellProps = {
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
  as?: ElementType;
};

/**
 * The editorial frame that runs down the whole page: a centered 1320px
 * column with hairline rails on either side.
 */
export function Shell({ children, className, tone = "light", as: Tag = "div" }: ShellProps) {
  return (
    <Tag
      className={cn(
        "relative mx-auto w-full max-w-[1320px] border-x px-6 sm:px-8 lg:px-12 xl:px-14",
        tone === "dark" ? "border-white/10" : "border-line",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
