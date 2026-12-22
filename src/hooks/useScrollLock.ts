import { useEffect } from "react";
import { useSmoothScroll } from "@/providers/SmoothScrollProvider";

/**
 * Locks page scrolling while a dialog, menu or palette is open.
 * Compensates for the scrollbar width so the layout doesn't jump,
 * and pauses Lenis so wheel/touch scrolling cannot leak through.
 */
export function useScrollLock(locked: boolean) {
  const { stop, start } = useSmoothScroll();

  useEffect(() => {
    if (!locked) return;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const previousOverflow = document.documentElement.style.overflow;
    const previousPadding = document.body.style.paddingRight;

    document.documentElement.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    stop();

    return () => {
      document.documentElement.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
      start();
    };
  }, [locked, stop, start]);
}
