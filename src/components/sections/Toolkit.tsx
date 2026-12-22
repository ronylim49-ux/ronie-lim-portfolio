import { motion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Shell } from "@/components/ui/Shell";
import { skillGroups, strengths, tools } from "@/data/resume";
import { cn } from "@/lib/cn";
import { EASE_OUT } from "@/lib/motion";
import type { SkillLevel } from "@/types/resume";

const levelStyles: Record<SkillLevel, string> = {
  Core: "border-accent-bright/45 bg-accent-bright/[0.08] text-accent-bright",
  Working: "border-cream/25 text-cream/75",
  Familiar: "border-cream/15 text-cream/45",
};

/**
 * Dark "toolkit" band: an accessible, keyboard-driven tab list of skill
 * groups on the left and an animated skill sheet on the right.
 */
export function Toolkit() {
  const [activeId, setActiveId] = useState(skillGroups[0]!.id);
  const activeIndex = Math.max(
    0,
    skillGroups.findIndex((group) => group.id === activeId),
  );
  const activeGroup = skillGroups[activeIndex]!;
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = (index + 1) % skillGroups.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (index - 1 + skillGroups.length) % skillGroups.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = skillGroups.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    const nextGroup = skillGroups[next]!;
    setActiveId(nextGroup.id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      id="toolkit"
      aria-labelledby="toolkit-title"
      className="tone-dark relative overflow-hidden bg-ink py-24 text-cream sm:py-28 lg:py-36"
    >
      {/* Warm accent glow in the top-right corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 size-[440px] rounded-full bg-accent/[0.13] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:linear-gradient(to_right,rgba(243,239,230,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(243,239,230,0.035)_1px,transparent_1px)] [background-size:88px_88px] [mask-image:radial-gradient(ellipse_70%_60%_at_70%_10%,black,transparent_75%)]"
      />

      <Shell tone="dark" className="relative">
        <Reveal>
          <SectionIntro index="03" label="Toolkit" tone="dark" aside="Skills, tools & strengths" />
        </Reveal>

        <div className="mt-10 grid gap-7 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="lg:col-span-7">
            <h2
              id="toolkit-title"
              className="max-w-[14ch] font-display text-[clamp(2.7rem,5.2vw,4.6rem)] leading-[0.98] tracking-[-0.02em] text-cream"
            >
              Tools I reach for. <em className="text-accent-bright">Skills I&rsquo;m sharpening.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="max-w-[46ch] text-[16px] leading-[1.7] text-cream/55">
              No buzzword list — only what I&rsquo;ve used in coursework and real projects, and
              an honest note on how deep each one goes.
            </p>
          </Reveal>
        </div>

        {/* Skill explorer */}
        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <div
              role="tablist"
              aria-label="Skill groups"
              aria-orientation="vertical"
              className="flex flex-col border-t border-white/12"
            >
              {skillGroups.map((group, i) => {
                const selected = group.id === activeGroup.id;
                return (
                  <button
                    key={group.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`skill-tab-${group.id}`}
                    aria-selected={selected}
                    aria-controls={`skill-panel-${group.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveId(group.id)}
                    onKeyDown={(event) => handleKeyDown(event, i)}
                    className={cn(
                      "group relative flex w-full items-center justify-between gap-4 border-b border-white/10 py-5 text-left transition-colors duration-300",
                      selected ? "text-cream" : "text-cream/40 hover:text-cream/75",
                    )}
                  >
                    <span className="flex items-baseline gap-4">
                      <span
                        className={cn(
                          "font-mono text-[11px] tracking-[0.16em] transition-colors duration-300",
                          selected ? "text-accent-bright" : "text-cream/30",
                        )}
                      >
                        {group.index}
                      </span>
                      <span className="font-display text-[1.85rem] leading-none tracking-[-0.01em] sm:text-[2.05rem]">
                        {group.label}
                      </span>
                    </span>
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-[10px] tracking-[0.14em] text-cream/30">
                        {String(group.skills.length).padStart(2, "0")}
                      </span>
                      {selected && (
                        <motion.span
                          layoutId="toolkit-tab-bar"
                          className="absolute right-0 bottom-[-1px] left-0 h-[2px] bg-accent-bright"
                          transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-6 hidden items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-cream/30 uppercase lg:flex">
              <span className="rounded border border-white/15 px-1.5 py-0.5 text-[9px]">↑</span>
              <span className="rounded border border-white/15 px-1.5 py-0.5 text-[9px]">↓</span>
              to switch groups
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8">
            {skillGroups.map((group) => {
              const selected = group.id === activeGroup.id;
              return (
                <div
                  key={group.id}
                  id={`skill-panel-${group.id}`}
                  role="tabpanel"
                  aria-labelledby={`skill-tab-${group.id}`}
                  tabIndex={selected ? 0 : -1}
                  hidden={!selected}
                  className="outline-offset-8"
                >
                  <motion.div
                    initial={false}
                    animate={selected ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ duration: 0.34, ease: EASE_OUT }}
                  >
                    <p className="max-w-[52ch] font-display text-[22px] leading-[1.3] text-cream/80 italic sm:text-[25px]">
                      {group.summary}
                    </p>

                    <ul className="mt-7 border-t border-white/12">
                      {group.skills.map((skill) => (
                        <li
                          key={skill.name}
                          className="grid gap-3 border-b border-white/10 py-6 sm:grid-cols-[minmax(0,210px)_1fr] sm:gap-8 lg:grid-cols-[minmax(0,236px)_1fr]"
                        >
                          <div>
                            <h3 className="font-display text-[1.9rem] leading-[1.05] tracking-[-0.01em] text-cream">
                              {skill.name}
                            </h3>
                            <span
                              className={cn(
                                "mt-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-[3px] font-mono text-[9.5px] tracking-[0.14em] uppercase",
                                levelStyles[skill.level],
                              )}
                            >
                              <span aria-hidden="true" className="size-1 rounded-full bg-current" />
                              {skill.level}
                            </span>
                          </div>
                          <div>
                            <p className="text-[15px] leading-[1.68] text-cream/65">{skill.note}</p>
                            <p className="mt-3 font-mono text-[10px] tracking-[0.14em] text-cream/35 uppercase">
                              Used in · {skill.usedIn.join(" · ")}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              );
            })}
          </Reveal>
        </div>

        {/* Tools & strengths */}
        <div className="mt-16 grid gap-10 border-t border-white/12 pt-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <h3 className="label-mono text-accent-bright">Everyday tools</h3>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-[13.5px] tracking-[-0.005em] text-cream/80 transition-colors duration-300 hover:border-white/35 hover:text-cream"
                >
                  {tool}
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-[40ch] text-[14px] leading-[1.65] text-cream/45">
              The editors, database tools and version-control habits behind the coursework and
              projects.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <h3 className="label-mono text-accent-bright">Working strengths</h3>
            <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
              {strengths.map((strength, i) => (
                <li
                  key={strength}
                  className="flex items-baseline gap-3.5 border-b border-white/10 py-3.5 text-[15px] text-cream/80"
                >
                  <span className="font-mono text-[10px] tracking-[0.12em] text-cream/35">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {strength}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Shell>
    </section>
  );
}
