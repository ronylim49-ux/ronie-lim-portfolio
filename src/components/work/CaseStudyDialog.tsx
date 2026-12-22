import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { ProjectVisual } from "@/components/work/ProjectVisual";
import { projects } from "@/data/resume";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useScrollLock } from "@/hooks/useScrollLock";
import { EASE_OUT } from "@/lib/motion";
import type { Project, ProjectId } from "@/types/resume";

type CaseStudyDialogProps = {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (id: ProjectId) => void;
};

/**
 * Full case-study sheet. Opens as an accessible modal dialog with its own
 * scroll region, focus trap, Escape handling and "next project" flow.
 */
export function CaseStudyDialog({ project, onClose, onSelectProject }: CaseStudyDialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const open = Boolean(project);

  useScrollLock(open);
  useFocusTrap(panelRef, open, { onEscape: onClose, initialFocus: "[data-dialog-close]" });

  useEffect(() => {
    if (project) scrollRef.current?.scrollTo({ top: 0 });
  }, [project]);

  const index = project ? projects.findIndex((item) => item.id === project.id) : -1;
  const nextProject = project ? projects[(index + 1) % projects.length]! : null;

  return (
    <AnimatePresence>
      {project && nextProject ? (
        <motion.div
          key="case-study"
          className="fixed inset-0 z-[100] flex items-stretch justify-center sm:items-center sm:p-5 lg:p-8"
        >
          <motion.div
            aria-hidden="true"
            onClick={onClose}
            className="absolute inset-0 bg-ink/65 backdrop-blur-[6px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            tabIndex={-1}
            className="tone-light relative z-10 flex h-full w-full max-w-[980px] flex-col overflow-hidden bg-paper text-ink shadow-[0_50px_140px_-30px_rgba(0,0,0,0.65)] outline-none sm:h-auto sm:max-h-[88svh] sm:border sm:border-ink/20"
            initial={{ opacity: 0, y: 36, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.99 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
          >
            {/* Dialog top bar */}
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-line bg-paper/95 px-5 py-3.5 backdrop-blur sm:px-8">
              <p className="label-mono text-muted-soft">
                Case study — <span className="text-ink">{project.index}</span> /{" "}
                {String(projects.length).padStart(2, "0")}
              </p>
              <div className="flex items-center gap-3">
                <span className="label-mono hidden text-[9.5px] text-muted-soft md:block">
                  {project.category}
                </span>
                <button
                  data-dialog-close
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-ink/15 px-4 text-[13px] font-medium text-ink transition-colors duration-300 hover:bg-ink hover:text-paper"
                >
                  <X className="size-4" strokeWidth={1.9} />
                  Close
                </button>
              </div>
            </div>

            {/* Dialog scroll area — focusable so keyboards can scroll it */}
            <div
              ref={scrollRef}
              data-lenis-prevent
              role="region"
              aria-label="Case study content"
              tabIndex={0}
              className="flex-1 overflow-y-auto overscroll-contain focus-visible:outline-none"
            >
              <div className="px-5 pt-8 pb-10 sm:px-8 sm:pt-10 lg:px-12 lg:pt-12 lg:pb-14">
                <header>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] tracking-[0.14em] text-muted-soft uppercase">
                    <span className="text-accent">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.status}</span>
                  </div>
                  <h2
                    id="case-study-title"
                    className="mt-4 font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-[0.92] tracking-[-0.025em] text-ink"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-3 font-display text-[22px] leading-snug text-muted italic sm:text-[26px]">
                    {project.tagline}
                  </p>
                  <p className="mt-6 max-w-[62ch] text-[16.5px] leading-[1.7] text-ink/80">
                    {project.summary}
                  </p>
                </header>

                <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line py-5 sm:grid-cols-4">
                  {[
                    { label: "Role", value: project.role },
                    { label: "Year", value: project.year },
                    { label: "Stack", value: project.stack.join(", ") },
                    { label: "Status", value: project.status },
                  ].map((item) => (
                    <div key={item.label}>
                      <dt className="label-mono text-[9.5px] text-muted-soft">{item.label}</dt>
                      <dd className="mt-1.5 text-[14px] leading-snug font-medium text-ink">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Cover visual */}
                <figure className="mt-8">
                  <div className="overflow-hidden border border-ink/15 bg-ink p-2 sm:p-2.5">
                    <ProjectVisual project={project} priority />
                  </div>
                  <figcaption className="mt-2.5 flex items-center justify-between gap-4 font-mono text-[10px] tracking-[0.14em] text-muted-soft uppercase">
                    <span>
                      Fig. {project.index} —{" "}
                      {project.cover ? "Interface capture" : "Architecture map"}
                    </span>
                    <span className="shrink-0">{project.year}</span>
                  </figcaption>
                </figure>

                {/* Key numbers */}
                <dl className="mt-9 grid grid-cols-3 border-y border-line">
                  {project.stats.map((stat, i) => (
                    <div
                      key={stat.label}
                      className={
                        i > 0 ? "flex flex-col-reverse border-l border-line py-5 pl-5" : "flex flex-col-reverse py-5"
                      }
                    >
                      <dt className="mt-2 font-mono text-[10px] tracking-[0.14em] text-muted-soft uppercase">
                        {stat.label}
                      </dt>
                      <dd className="font-display text-[2.6rem] leading-[0.9] tracking-[-0.01em] text-ink">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Story */}
                <div className="mt-10 grid gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <section>
                      <h3 className="label-mono text-accent">Context</h3>
                      <p className="mt-3 max-w-[62ch] text-[16px] leading-[1.7] text-muted">
                        {project.context}
                      </p>
                    </section>
                    <section className="mt-8">
                      <h3 className="label-mono text-accent">What I built</h3>
                      <p className="mt-3 max-w-[62ch] text-[16px] leading-[1.7] text-muted">
                        {project.built}
                      </p>
                    </section>
                    {project.note ? (
                      <p className="mt-7 border-l-2 border-accent pl-4 text-[14.5px] leading-relaxed text-muted italic">
                        {project.note}
                      </p>
                    ) : null}
                  </div>

                  <div className="lg:col-span-5">
                    <h3 className="label-mono text-accent">Details that mattered</h3>
                    <ul className="mt-4">
                      {project.details.map((detail, i) => (
                        <li
                          key={detail.slice(0, 28)}
                          className="flex gap-4 border-t border-line py-4 first:border-t-0 first:pt-0"
                        >
                          <span className="label-mono pt-1 text-[9.5px] text-muted-soft">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <p className="text-[15px] leading-[1.65] text-ink/85">{detail}</p>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-ink/15 bg-paper-bright px-3 py-1 font-mono text-[10.5px] tracking-[0.12em] text-ink/75 uppercase"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Extra screens */}
                {project.gallery.length > 0 ? (
                  <section className="mt-12">
                    <h3 className="label-mono text-accent">More screens</h3>
                    <div className="mt-4 grid gap-7">
                      {project.gallery.map((shot) => (
                        <figure key={shot.src}>
                          <div className="overflow-hidden border border-ink/15 bg-ink p-2 sm:p-2.5">
                            <img
                              src={shot.src}
                              alt={shot.alt}
                              width={1440}
                              height={900}
                              loading="lazy"
                              decoding="async"
                              className="aspect-[16/10] w-full object-cover object-top"
                            />
                          </div>
                          <figcaption className="mt-2.5 font-mono text-[10px] tracking-[0.14em] text-muted-soft uppercase">
                            {shot.caption}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </section>
                ) : null}

                {/* Footer navigation */}
                <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <Button variant="outline" size="md" onClick={onClose}>
                    Back to all work
                  </Button>
                  <Button variant="primary" size="md" onClick={() => onSelectProject(nextProject.id)}>
                    Next project — {nextProject.title}
                    <ArrowRight
                      className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5"
                      strokeWidth={2}
                    />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
