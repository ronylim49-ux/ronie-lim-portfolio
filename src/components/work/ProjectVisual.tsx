import { LibCoreBlueprint } from "@/components/work/LibCoreBlueprint";
import type { Project } from "@/types/resume";
import { cn } from "@/lib/cn";

type ProjectVisualProps = {
  project: Project;
  className?: string;
  priority?: boolean;
  zoomOnHover?: boolean;
};

/** Renders a project's real screenshot, or the LibCore blueprint when there is none. */
export function ProjectVisual({
  project,
  className,
  priority = false,
  zoomOnHover = false,
}: ProjectVisualProps) {
  if (!project.cover) {
    return (
      <div className={cn("relative aspect-[16/10] w-full overflow-hidden bg-[#10160f]", className)}>
        <LibCoreBlueprint />
      </div>
    );
  }

  return (
    <div className={cn("relative aspect-[16/10] w-full overflow-hidden bg-paper-deep", className)}>
      <img
        src={project.cover}
        alt={project.coverAlt}
        width={1440}
        height={900}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        className={cn(
          "h-full w-full object-cover object-top",
          zoomOnHover && "transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]",
        )}
      />
    </div>
  );
}
