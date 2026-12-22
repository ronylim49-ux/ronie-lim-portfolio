import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ProjectPreview } from "@/components/work/ProjectPreview";
import { projects } from "@/data/resume";
import { cn } from "@/lib/cn";
import { EASE_OUT } from "@/lib/motion";
import type { ProjectId } from "@/types/resume";

type ProjectExplorerProps = {
  onOpenCaseStudy: (id: ProjectId) => void;
};

/**
 * Desktop project browser: an accessible vertical tab list on the left,
 * a sticky live preview on the right.
 */
export function ProjectExplorer({ onOpenCaseStudy }: ProjectExplorerProps) {
  const [activeId, setActiveId] = useState<ProjectId>(projects[0]!.id);
  const active = projects.find((project) => project.id === activeId) ?? projects[0]!;
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = (index + 1) % projects.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (index - 1 + projects.length) % projects.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = projects.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActiveId(projects[next]!.id);
    tabRefs.current[next]?.focus();
  };

  const handlePointerEnter = (event: PointerEvent<HTMLButtonElement>, id: ProjectId) => {
    if (event.pointerType === "mouse") setActiveId(id);
  };

  return (
    <div className="grid items-start gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div
          role="tablist"
          aria-label="Selected projects"
          aria-orientation="vertical"
          className="border-b border-line"
        >
          {projects.map((project, i) => {
            const selected = project.id === activeId;
            return (
              <button
                key={project.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`project-tab-${project.id}`}
                aria-selected={selected}
                aria-controls="project-preview"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(project.id)}
                onKeyDown={(event) => handleKeyDown(event, i)}
                onPointerEnter={(event) => handlePointerEnter(event, project.id)}
                className={cn(
                  "group relative block w-full border-t border-line py-5 pr-3 pl-5 text-left transition-colors duration-300",
                  selected ? "bg-ink/[0.028]" : "hover:bg-ink/[0.018]",
                )}
              >
                <AnimatePresence>
                  {selected && (
                    <motion.span
                      layoutId="project-active-bar"
                      className="absolute top-0 bottom-0 left-0 w-[2px] bg-accent"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    />
                  )}
                </AnimatePresence>

                <div className="flex items-baseline gap-4">
                  <span
                    className={cn(
                      "font-mono text-[10.5px] tracking-[0.14em] transition-colors duration-300",
                      selected ? "text-accent" : "text-muted-soft",
                    )}
                  >
                    {project.index}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3
                      className={cn(
                        "font-display text-[2rem] leading-[0.95] tracking-[-0.015em] transition-colors duration-300 xl:text-[2.2rem]",
                        selected ? "text-accent" : "text-ink group-hover:text-accent",
                      )}
                    >
                      {project.title}
                    </h3>
                    <p className="mt-2 flex flex-wrap items-center gap-x-2 text-[13px] text-muted">
                      <span>{project.tagline}</span>
                    </p>
                  </div>

                  <ArrowUpRight
                    aria-hidden="true"
                    className={cn(
                      "size-5 shrink-0 transition-all duration-300",
                      selected
                        ? "translate-x-0 text-accent opacity-100"
                        : "-translate-x-1 text-muted-soft opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
                    )}
                    strokeWidth={1.7}
                  />
                </div>
              </button>
            );
          })}
        </div>

        <motion.p
          key={active.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
          className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] tracking-[0.14em] text-muted-soft uppercase"
        >
          <span>{active.category}</span>
          <span aria-hidden="true" className="size-1 rounded-full bg-line-strong" />
          <span>{active.year}</span>
          <span aria-hidden="true" className="size-1 rounded-full bg-line-strong" />
          <span>{active.role}</span>
        </motion.p>
      </div>

      <div
        id="project-preview"
        role="tabpanel"
        aria-labelledby={`project-tab-${active.id}`}
        className="lg:sticky lg:top-[104px] lg:col-span-7"
      >
        <ProjectPreview project={active} onOpenCaseStudy={onOpenCaseStudy} />
      </div>
    </div>
  );
}
