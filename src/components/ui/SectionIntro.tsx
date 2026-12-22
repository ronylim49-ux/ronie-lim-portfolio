import { cn } from "@/lib/cn";

type SectionIntroProps = {
  index: string;
  label: string;
  aside?: string;
  tone?: "light" | "dark";
  className?: string;
};

/** Numbered section rule: "01 — About ---------- aside". */
export function SectionIntro({
  index,
  label,
  aside,
  tone = "light",
  className,
}: SectionIntroProps) {
  const dark = tone === "dark";
  return (
    <div className={cn("flex items-center gap-4 border-t pt-5", dark ? "border-white/15" : "border-ink/15", className)}>
      <span className={cn("label-mono", dark ? "text-accent-bright" : "text-accent")}>{index}</span>
      <span className={cn("label-mono", dark ? "text-cream" : "text-ink")}>{label}</span>
      <span aria-hidden="true" className={cn("h-px flex-1", dark ? "bg-white/10" : "bg-ink/10")} />
      {aside ? (
        <span className={cn("label-mono hidden text-right sm:block", dark ? "text-cream/45" : "text-muted-soft")}>
          {aside}
        </span>
      ) : null}
    </div>
  );
}
