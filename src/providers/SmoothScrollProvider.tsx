import Lenis from "lenis";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

type ScrollTarget = string | number | HTMLElement;

type SmoothScrollValue = {
  /** Scroll to a selector, element or pixel offset with easing. */
  scrollTo: (target: ScrollTarget, options?: { offset?: number; immediate?: boolean }) => void;
  /** Jump to top (used by logo and back-to-top controls). */
  scrollToTop: () => void;
  /** Pause/resume the smooth scroller while a modal is open. */
  stop: () => void;
  start: () => void;
};

const SmoothScrollContext = createContext<SmoothScrollValue | null>(null);

const HEADER_OFFSET = -80;

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reducedMotion = usePrefersReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const instance = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      anchors: false,
    });

    lenisRef.current = instance;

    let frame = 0;
    const loop = (time: number) => {
      instance.raf(time);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      instance.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const scrollTo = useCallback<SmoothScrollValue["scrollTo"]>(
    (target, options = {}) => {
      const { offset = HEADER_OFFSET, immediate = false } = options;
      const instance = lenisRef.current;

      if (instance) {
        instance.scrollTo(target, {
          offset,
          immediate: immediate || reducedMotion,
          duration: 1.15,
        });
        return;
      }

      const behavior: ScrollBehavior = reducedMotion || immediate ? "instant" : "smooth";
      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior });
      } else if (typeof target === "string") {
        const el = document.querySelector<HTMLElement>(target);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY + offset;
          window.scrollTo({ top, behavior });
        }
      } else {
        const top = target.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top, behavior });
      }
    },
    [reducedMotion],
  );

  const scrollToTop = useCallback(() => {
    const instance = lenisRef.current;
    if (instance) {
      instance.scrollTo(0, { duration: 1.3, immediate: reducedMotion });
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
    }
  }, [reducedMotion]);

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const value = useMemo<SmoothScrollValue>(
    () => ({ scrollTo, scrollToTop, stop, start }),
    [scrollTo, scrollToTop, stop, start],
  );

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSmoothScroll() {
  const context = useContext(SmoothScrollContext);
  if (!context) {
    throw new Error("useSmoothScroll must be used inside <SmoothScrollProvider>.");
  }
  return context;
}
