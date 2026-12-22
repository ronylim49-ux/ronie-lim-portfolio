import { cn } from "@/lib/cn";

type MonogramProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
  tone?: "light" | "dark";
};

/** The RL mark: a small letterpress tile with an accent full-stop. */
export function Monogram({ className, size = "md", tone = "light" }: MonogramProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex shrink-0 select-none items-center justify-center rounded-[10px] font-display leading-none",
        tone === "light" ? "bg-ink text-paper" : "bg-paper text-ink",
        size === "sm" && "size-8 text-[17px]",
        size === "md" && "size-10 text-[21px]",
        size === "lg" && "size-12 text-[25px]",
        className,
      )}
    >
      <span className="translate-y-[1px] tracking-[-0.05em]">RL</span>
      <span
        className={cn(
          "absolute -right-0.5 -top-0.5 rounded-full bg-accent ring-2",
          tone === "light" ? "ring-paper" : "ring-ink-soft",
          size === "sm" ? "size-1.5" : "size-2",
        )}
      />
    </span>
  );
}
