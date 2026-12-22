import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Check } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Hero } from "@/components/hero/Hero";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { CommandPalette } from "@/components/overlays/CommandPalette";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Journey } from "@/components/sections/Journey";
import { Toolkit } from "@/components/sections/Toolkit";
import { Work } from "@/components/sections/Work";
import { Marquee } from "@/components/ui/Marquee";
import { CaseStudyDialog } from "@/components/work/CaseStudyDialog";
import { profile, projectById, tickerItems } from "@/data/resume";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { EASE_OUT } from "@/lib/motion";
import type { ProjectId } from "@/types/resume";

function isTypingTarget(target: EventTarget | null) {
  const element = target as HTMLElement | null;
  if (!element) return false;
  return (
    element.tagName === "INPUT" ||
    element.tagName === "TEXTAREA" ||
    element.tagName === "SELECT" ||
    element.isContentEditable
  );
}

export default function App() {
  const [caseStudyId, setCaseStudyId] = useState<ProjectId | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);
  const { copy } = useCopyToClipboard(2200);

  const activeProject = projectById(caseStudyId);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  useEffect(
    () => () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    },
    [],
  );

  const closeCaseStudy = useCallback(() => setCaseStudyId(null), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  const openPalette = useCallback(() => {
    setCaseStudyId(null);
    setPaletteOpen(true);
  }, []);

  const handleCopyEmail = useCallback(() => {
    void copy(profile.email).then((ok) => {
      showToast(
        ok ? `Copied ${profile.email} to clipboard` : "Couldn’t copy — select the address instead",
      );
    });
  }, [copy, showToast]);

  // Global shortcuts: Ctrl/⌘+K toggles the palette, "/" opens it when not typing.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (paletteOpen) {
          setPaletteOpen(false);
        } else {
          setCaseStudyId(null);
          setPaletteOpen(true);
        }
        return;
      }

      if (
        event.key === "/" &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        !isTypingTarget(event.target) &&
        !paletteOpen &&
        !caseStudyId
      ) {
        event.preventDefault();
        setPaletteOpen(true);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [paletteOpen, caseStudyId]);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-paper"
      >
        Skip to content
      </a>

      <ScrollProgress />
      <Header onOpenPalette={openPalette} />

      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Marquee items={tickerItems} />
        <About />
        <Work onOpenCaseStudy={setCaseStudyId} />
        <Toolkit />
        <Journey />
        <Contact />
      </main>

      <Footer />

      <CaseStudyDialog
        project={activeProject ?? null}
        onClose={closeCaseStudy}
        onSelectProject={setCaseStudyId}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={closePalette}
        onOpenProject={setCaseStudyId}
        onCopyEmail={handleCopyEmail}
      />

      {/* Toast */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-[130] flex justify-center px-4"
      >
        <AnimatePresence>
          {toast ? (
            <motion.div
              key={toast}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.32, ease: EASE_OUT }}
              className="flex items-center gap-2.5 rounded-full border border-white/15 bg-ink px-5 py-3 text-[13px] font-medium text-cream shadow-[0_18px_44px_-12px_rgba(0,0,0,0.55)]"
            >
              <Check className="size-4 text-signal" strokeWidth={2.2} />
              {toast}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <div aria-hidden="true" className="grain-overlay" />
    </MotionConfig>
  );
}
