import { AnimatePresence, motion } from "motion/react";
import { Copy, CornerDownLeft, Download, Mail } from "lucide-react";
import {
  Fragment,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { Monogram } from "@/components/ui/Monogram";
import { navItems, profile, projects } from "@/data/resume";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useScrollLock } from "@/hooks/useScrollLock";
import { cn } from "@/lib/cn";
import { EASE_OUT } from "@/lib/motion";
import { useSmoothScroll } from "@/providers/SmoothScrollProvider";
import type { ProjectId, SectionId } from "@/types/resume";

type PaletteGroup = "Sections" | "Projects" | "Actions";

type PaletteItem = {
  id: string;
  group: PaletteGroup;
  label: string;
  hint: string;
  index: string;
} & (
  | { kind: "section"; sectionId: SectionId | "top" }
  | { kind: "project"; projectId: ProjectId }
  | { kind: "action"; action: "download" | "copyEmail" | "email" }
);

const GROUP_ORDER: PaletteGroup[] = ["Sections", "Projects", "Actions"];

const sectionHints: Record<SectionId, string> = {
  about: "Background, principles & at a glance",
  work: "Five selected projects",
  toolkit: "Skills, tools & strengths",
  journey: "Education & practice timeline",
  contact: "Email, availability & message form",
};

const allItems: PaletteItem[] = [
  {
    id: "home",
    group: "Sections",
    kind: "section",
    sectionId: "top",
    index: "00",
    label: "Home",
    hint: "Back to the top of the page",
  },
  ...navItems.map(
    (item): PaletteItem => ({
      id: `section-${item.id}`,
      group: "Sections",
      kind: "section",
      sectionId: item.id,
      index: item.index,
      label: item.label,
      hint: sectionHints[item.id],
    }),
  ),
  ...projects.map(
    (project): PaletteItem => ({
      id: `project-${project.id}`,
      group: "Projects",
      kind: "project",
      projectId: project.id,
      index: project.index,
      label: project.title,
      hint: `${project.tagline} · ${project.category}`,
    }),
  ),
  {
    id: "action-cv",
    group: "Actions",
    kind: "action",
    action: "download",
    index: "PDF",
    label: "Download CV",
    hint: "One-page resume · PDF",
  },
  {
    id: "action-copy-email",
    group: "Actions",
    kind: "action",
    action: "copyEmail",
    index: "@",
    label: "Copy email address",
    hint: profile.email,
  },
  {
    id: "action-email",
    group: "Actions",
    kind: "action",
    action: "email",
    index: "→",
    label: "Email Ronie",
    hint: "Open a blank message in your mail app",
  },
];

const kbdClass =
  "inline-flex h-5 min-w-5 items-center justify-center rounded border border-ink/15 bg-paper-bright px-1.5 font-mono text-[9.5px] leading-none text-muted";

type CommandPaletteProps = {
  open: boolean;
  onClose: () => void;
  onOpenProject: (id: ProjectId) => void;
  onCopyEmail: () => void;
};

/**
 * Command palette (Ctrl/⌘K or "/"): a searchable overlay for jumping to
 * sections, opening case studies and running quick actions. Implemented
 * as an ARIA combobox + listbox with full arrow-key support.
 */
export function CommandPalette({
  open,
  onClose,
  onOpenProject,
  onCopyEmail,
}: CommandPaletteProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Array<HTMLLIElement | null>>([]);
  const { scrollTo } = useSmoothScroll();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  useScrollLock(open);
  useFocusTrap(panelRef, open, {
    onEscape: onClose,
    initialFocus: "[data-palette-input]",
  });

  // Fresh state every time the palette opens (adjusting state during render
  // is the recommended alternative to a reset effect).
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setQuery("");
      setActiveIndex(0);
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter((item) =>
      `${item.label} ${item.hint} ${item.group}`.toLowerCase().includes(q),
    );
  }, [query]);

  const active = Math.min(activeIndex, Math.max(0, filtered.length - 1));
  const activeItem = filtered[active];

  // Keep the highlighted option visible inside the scrolling list.
  useEffect(() => {
    if (!open) return;
    optionRefs.current[active]?.scrollIntoView({ block: "nearest" });
  }, [active, open, query]);

  const run = (item: PaletteItem) => {
    if (item.kind === "section") {
      onClose();
      window.setTimeout(() => {
        if (item.sectionId === "top") {
          scrollTo(0, { offset: 0 });
        } else {
          scrollTo(`#${item.sectionId}`);
        }
      }, 220);
      return;
    }

    if (item.kind === "project") {
      onClose();
      window.setTimeout(() => onOpenProject(item.projectId), 220);
      return;
    }

    if (item.action === "download") {
      const link = document.createElement("a");
      link.href = profile.resumeUrl;
      link.download = "";
      document.body.appendChild(link);
      link.click();
      link.remove();
      onClose();
      return;
    }

    if (item.action === "copyEmail") {
      onCopyEmail();
      onClose();
      return;
    }

    window.location.href = `mailto:${profile.email}`;
    onClose();
  };

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filtered.length === 0) return;
      setActiveIndex((active + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filtered.length === 0) return;
      setActiveIndex((active - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      if (filtered.length > 0) setActiveIndex(filtered.length - 1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (activeItem) run(activeItem);
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="palette"
          className="fixed inset-0 z-[120] flex items-start justify-center px-4 pt-[11svh] sm:px-6"
        >
          <motion.div
            aria-hidden="true"
            onClick={onClose}
            className="absolute inset-0 bg-ink/60 backdrop-blur-[6px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation"
            tabIndex={-1}
            className="relative z-10 flex max-h-[78svh] w-full max-w-[640px] flex-col overflow-hidden border border-ink/25 bg-paper-bright text-ink shadow-[0_44px_120px_-24px_rgba(0,0,0,0.65)] outline-none"
            initial={{ opacity: 0, y: -16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.99 }}
            transition={{ duration: 0.34, ease: EASE_OUT }}
          >
            {/* Search row */}
            <div className="flex shrink-0 items-center gap-3 border-b border-line px-4 py-3.5 sm:px-5">
              <Monogram size="sm" />
              <div className="flex min-w-0 flex-1 items-center gap-2.5 pl-1">
                <span className="sr-only">Search sections, projects and actions</span>
                <input
                  data-palette-input
                  type="text"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls="palette-listbox"
                  aria-autocomplete="list"
                  aria-label="Search sections, projects and actions"
                  aria-activedescendant={
                    activeItem ? `palette-option-${activeItem.id}` : undefined
                  }
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  placeholder="Jump to a section, project or action…"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={handleInputKeyDown}
                  className="w-full bg-transparent text-[16px] tracking-[-0.01em] text-ink outline-none placeholder:text-muted-soft focus-visible:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick navigation"
                className="shrink-0 rounded-md border border-ink/15 px-2 py-1 font-mono text-[10px] tracking-[0.08em] text-muted uppercase transition-colors duration-200 hover:border-ink/40 hover:text-ink"
              >
                Esc
              </button>
            </div>

            {/* Results */}
            <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain py-2">
              <ul id="palette-listbox" role="listbox" aria-label="Quick navigation results">
                {filtered.length === 0 ? (
                  <li role="presentation" className="px-6 py-12 text-center">
                    <p className="font-display text-[28px] leading-tight text-ink italic">
                      No matches for &ldquo;{query.trim()}&rdquo;.
                    </p>
                    <p className="mt-2 text-[13.5px] text-muted">
                      Try &ldquo;work&rdquo;, &ldquo;Brewmance&rdquo;, &ldquo;CV&rdquo; or
                      &ldquo;email&rdquo;.
                    </p>
                  </li>
                ) : (
                  GROUP_ORDER.map((group) => {
                    const entries = filtered
                      .map((item, index) => ({ item, index }))
                      .filter(({ item }) => item.group === group);
                    if (entries.length === 0) return null;

                    return (
                      <Fragment key={group}>
                        <li
                          role="presentation"
                          className="label-mono flex items-center gap-3 px-5 pt-4 pb-2 text-[9px] text-muted-soft"
                        >
                          {group}
                          <span aria-hidden="true" className="h-px flex-1 bg-line" />
                          <span>{String(entries.length).padStart(2, "0")}</span>
                        </li>
                        {entries.map(({ item, index }) => {
                          const highlighted = index === active;
                          return (
                            <li
                              key={item.id}
                              ref={(el) => {
                                optionRefs.current[index] = el;
                              }}
                              id={`palette-option-${item.id}`}
                              role="option"
                              aria-selected={highlighted}
                              onMouseMove={() => {
                                if (!highlighted) setActiveIndex(index);
                              }}
                              onClick={() => run(item)}
                              className={cn(
                                "mx-2 flex cursor-pointer items-center gap-3.5 rounded-lg px-3 py-2.5 transition-colors duration-150",
                                highlighted ? "bg-ink text-paper" : "text-ink",
                              )}
                            >
                              <span
                                className={cn(
                                  "flex size-8 shrink-0 items-center justify-center rounded-md border font-mono text-[9.5px] tracking-[0.06em]",
                                  highlighted
                                    ? "border-white/15 bg-white/[0.06] text-accent-bright"
                                    : "border-ink/10 bg-paper text-muted-soft",
                                )}
                              >
                                {item.kind === "action" && item.action === "download" ? (
                                  <Download className="size-3.5" strokeWidth={1.9} />
                                ) : item.kind === "action" && item.action === "copyEmail" ? (
                                  <Copy className="size-3.5" strokeWidth={1.9} />
                                ) : item.kind === "action" && item.action === "email" ? (
                                  <Mail className="size-3.5" strokeWidth={1.9} />
                                ) : (
                                  item.index
                                )}
                              </span>

                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-[14.5px] font-medium tracking-[-0.01em]">
                                  {item.label}
                                </span>
                                <span
                                  className={cn(
                                    "block truncate text-[12.5px]",
                                    highlighted ? "text-paper/55" : "text-muted",
                                  )}
                                >
                                  {item.hint}
                                </span>
                              </span>

                              {highlighted ? (
                                <CornerDownLeft
                                  aria-hidden="true"
                                  className="size-4 shrink-0 text-paper/45"
                                  strokeWidth={1.8}
                                />
                              ) : null}
                            </li>
                          );
                        })}
                      </Fragment>
                    );
                  })
                )}
              </ul>
            </div>

            {/* Key hints */}
            <div className="flex shrink-0 items-center justify-between gap-4 border-t border-line bg-paper px-5 py-3">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[10px] tracking-[0.08em] text-muted uppercase">
                <span className="flex items-center gap-1.5">
                  <kbd className={kbdClass}>↑</kbd>
                  <kbd className={kbdClass}>↓</kbd>
                  Navigate
                </span>
                <span className="flex items-center gap-1.5">
                  <kbd className={kbdClass}>↵</kbd>
                  Select
                </span>
                <span className="hidden items-center gap-1.5 sm:flex">
                  <kbd className={kbdClass}>Esc</kbd>
                  Close
                </span>
              </div>
              <span className="hidden font-mono text-[10px] tracking-[0.12em] text-muted-soft uppercase sm:inline">
                {filtered.length} / {allItems.length}
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
