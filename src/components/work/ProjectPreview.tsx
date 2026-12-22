import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ProjectVisual } from "@/components/work/ProjectVisual";
import { cn } from "@/lib/cn";
import { EASE_OUT } from "@/lib/motion";
import type { Project, ProjectId } from "@/types/resume";

type ProjectPreviewProps = {
  project: Project;
  onOpenCaseStudy: (id: ProjectId) => void;
};

/**
 * Sticky preview panel inside the desktop project explorer. Each part
 * (visual, copy, stats) crossfades when the selected project changes.
 */
export function ProjectPreview({ project, onOpenCaseStudy }: ProjectPreviewProps) {
  return (
    <div>
      <div className="group border border-ink bg-ink p-2.5 text-cream shadow-[10px_10px_0_0_rgba(21,23,20,0.06)] sm:p-3">
        <div className="flex items-center justify-between gap-4 px-1 pt-0.5 pb-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-[2px]"
              style={{ backgroundColor: project.accent }}
            />
            <span className="truncate font-mono text-[10.5px] tracking-[0.16em] text-cream/70 uppercase">
              Fig. {project.index} — {project.title}
            </span>
          </div>
          <span className="hidden shrink-0 font-mono text-[10.5px] tracking-[0.16em] text-cream/40 uppercase sm:block">
            {project.year}
          </span>
        </div>

        <div className="relative overflow-hidden bg-[#10140f]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.995 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
            >
              <ProjectVisual project={project} priority zoomOnHover />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.38, ease: EASE_OUT }}
          className="mt-7"
        >
          <p className="max-w-[58ch] text-[16px] leading-[1.65] text-muted">{project.summary}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-ink/15 bg-paper px-3 py-1 font-mono text-[10.5px] tracking-[0.12em] text-ink/75 uppercase"
              >
                {item}
              </span>
            ))}
          </div>

          <dl className="mt-6 grid grid-cols-3 border-y border-line">
            {project.stats.map((stat, i) => (
              <div
                key={stat.label}
                className={cn("flex flex-col-reverse py-4", i > 0 && "border-l border-line pl-5")}
              >
                <dt className="mt-2 font-mono text-[10px] tracking-[0.14em] text-muted-soft uppercase">
                  {stat.label}
                </dt>
                <dd className="font-display text-[2.35rem] leading-[0.9] tracking-[-0.01em] text-ink">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button variant="primary" onClick={() => onOpenCaseStudy(project.id)}>
              Read the case study
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                strokeWidth={2}
              />
            </Button>
            <span className="font-mono text-[10.5px] tracking-[0.14em] text-muted-soft uppercase">
              {project.status}
            </span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
