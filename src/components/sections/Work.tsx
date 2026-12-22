import { ArrowUpRight } from "lucide-react";
import { ProjectExplorer } from "@/components/work/ProjectExplorer";
import { ProjectVisual } from "@/components/work/ProjectVisual";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Shell } from "@/components/ui/Shell";
import { projects } from "@/data/resume";
import type { Project, ProjectId } from "@/types/resume";

type WorkProps = {
  onOpenCaseStudy: (id: ProjectId) => void;
};

function MobileProjectCard({
  project,
  onOpenCaseStudy,
}: {
  project: Project;
  onOpenCaseStudy: (id: ProjectId) => void;
}) {
  return (
    <Reveal>
      <article className="border-t border-line pt-7">
        <div className="flex items-baseline justify-between gap-4">
          <span className="label-mono text-accent">{project.index}</span>
          <span className="label-mono text-[9.5px] text-muted-soft">
            {project.category} · {project.year}
          </span>
        </div>
        <h3 className="mt-3 font-display text-[2.25rem] leading-none tracking-[-0.015em] text-ink">
          {project.title}
        </h3>
        <p className="mt-2 text-[14px] text-muted">{project.tagline}</p>

        <div className="mt-5 border border-ink bg-ink p-2">
          <ProjectVisual project={project} />
        </div>

        <p className="mt-5 text-[15.5px] leading-[1.65] text-muted">{project.summary}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-ink/15 bg-paper px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-ink/75 uppercase"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-5">
          <Button variant="primary" size="md" onClick={() => onOpenCaseStudy(project.id)}>
            Read the case study
            <ArrowUpRight className="size-4" strokeWidth={2} />
          </Button>
          <span className="font-mono text-[10px] tracking-[0.14em] text-muted-soft uppercase">
            {project.status}
          </span>
        </div>
      </article>
    </Reveal>
  );
}

export function Work({ onOpenCaseStudy }: WorkProps) {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative border-t border-line bg-paper-bright py-24 sm:py-28 lg:py-36"
    >
      <Shell>
        <Reveal>
          <SectionIntro index="02" label="Selected work" aside="Five projects · 2025 – 2026" />
        </Reveal>

        <div className="mt-10 grid gap-7 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="lg:col-span-7">
            <h2
              id="work-title"
              className="max-w-[13ch] font-display text-[clamp(2.7rem,5.2vw,4.6rem)] leading-[0.98] tracking-[-0.02em] text-ink"
            >
              Built, tested and <em className="text-accent">shipped.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="max-w-[46ch] text-[16px] leading-[1.7] text-muted">
              Four shipped front-ends and one system design. Pick a project to preview it, then
              open the case study for the thinking behind the screens.
            </p>
          </Reveal>
        </div>

        {/* Desktop: interactive explorer. Mobile: stacked cards. */}
        <div className="mt-12 hidden lg:block xl:mt-16">
          <ProjectExplorer onOpenCaseStudy={onOpenCaseStudy} />
        </div>

        <div className="mt-12 grid gap-14 lg:hidden">
          {projects.map((project) => (
            <MobileProjectCard
              key={project.id}
              project={project}
              onOpenCaseStudy={onOpenCaseStudy}
            />
          ))}
        </div>
      </Shell>
    </section>
  );
}
