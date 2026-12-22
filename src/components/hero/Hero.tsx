import { motion } from "motion/react";
import { ArrowDownRight, Download } from "lucide-react";
import { PortraitCard } from "@/components/hero/PortraitCard";
import { Button, ButtonLink } from "@/components/ui/Button";
import { MaskLine } from "@/components/ui/Reveal";
import { Shell } from "@/components/ui/Shell";
import { profile } from "@/data/resume";
import { useLocalTime } from "@/hooks/useLocalTime";
import { cn } from "@/lib/cn";
import { EASE_OUT } from "@/lib/motion";
import { useSmoothScroll } from "@/providers/SmoothScrollProvider";

const metaCells = [
  "py-4 pr-4 lg:py-5 lg:pr-6",
  "border-l border-line py-4 pr-4 pl-5 lg:py-5 lg:pr-6 lg:pl-6",
  "border-t border-line py-4 pr-4 lg:border-t-0 lg:border-l lg:py-5 lg:pr-6 lg:pl-6",
  "border-t border-l border-line py-4 pl-5 lg:border-t-0 lg:py-5 lg:pl-6",
];

export function Hero() {
  const { scrollTo } = useSmoothScroll();
  const time = useLocalTime(profile.timeZone);

  const meta = [
    { label: "Based in", value: "Taguig City, PH" },
    { label: "Studying", value: "BSIT, The Fisher Valley College" },
    { label: "Focus", value: "Front-end & small systems" },
    { label: "Local time", value: `${time} · GMT+8` },
  ];

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative overflow-hidden bg-paper pt-[96px] sm:pt-[108px] lg:pt-[120px]"
    >
      {/* Drafting grid fading out toward the edges */}
      <div
        aria-hidden="true"
        className="drafting-grid pointer-events-none absolute inset-0 opacity-80 [mask-image:radial-gradient(ellipse_72%_62%_at_58%_36%,black_8%,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -left-44 size-[460px] rounded-full bg-accent/[0.055] blur-3xl"
      />

      <Shell>
        <div className="relative grid items-center gap-14 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:min-h-[calc(100svh-252px)] lg:grid-cols-12 lg:gap-8 lg:pt-10 lg:pb-14">
          <div className="relative z-10 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.05 }}
            >
              <span className="inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-paper-bright/70 py-1.5 pr-4 pl-3 text-[12px] font-medium tracking-[0.005em] text-ink/80 backdrop-blur-sm">
                <span className="animate-breathe size-2 rounded-full bg-signal" />
                {profile.availability}
              </span>
            </motion.div>

            <h1 className="mt-6 font-display text-[clamp(3.4rem,8.1vw,7.9rem)] leading-[0.875] tracking-[-0.035em] text-ink">
              <MaskLine delay={0.12}>{profile.firstName}</MaskLine>
              <MaskLine delay={0.24}>
                <span className="text-accent italic">{profile.lastName}</span>
              </MaskLine>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.5 }}
              className="mt-7 max-w-[54ch] text-[17px] leading-[1.65] text-muted sm:text-[18px]"
            >
              <strong className="font-medium text-ink">Web developer & BSIT student</strong> at
              The Fisher Valley College. {profile.heroIntro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.62 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button variant="primary" size="lg" onClick={() => scrollTo("#work")}>
                See selected work
                <ArrowDownRight
                  className="size-[18px] transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:translate-y-0.5"
                  strokeWidth={1.9}
                />
              </Button>
              <ButtonLink href={profile.resumeUrl} download variant="outline" size="lg">
                Download CV
                <Download
                  className="size-4 transition-transform duration-300 group-hover/btn:translate-y-0.5"
                  strokeWidth={1.9}
                />
              </ButtonLink>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.82 }}
              className="label-mono mt-8 hidden text-[10px] text-muted-soft sm:block"
            >
              Portfolio — Vol. 01 · Updated 2026
            </motion.p>
          </div>

          <div className="relative lg:col-span-5">
            <PortraitCard />
          </div>
        </div>

        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.85 }}
          className="grid grid-cols-2 border-t border-line lg:grid-cols-4"
        >
          {meta.map((item, i) => (
            <div key={item.label} className={cn(metaCells[i])}>
              <dt className="label-mono text-[9.5px] text-muted-soft">{item.label}</dt>
              <dd className="mt-1.5 text-[13.5px] font-medium tracking-[-0.005em] text-ink sm:text-sm">
                {item.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </Shell>
    </section>
  );
}
