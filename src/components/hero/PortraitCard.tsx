import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useRef, type PointerEvent } from "react";
import { profile } from "@/data/resume";
import { useHoverPointer } from "@/hooks/useMediaQuery";
import { EASE_OUT } from "@/lib/motion";

/**
 * Portrait presented as a printed, slightly dimensional photograph.
 * On hover-capable devices it tilts toward the pointer and the image
 * drifts inside its frame for a quiet parallax effect.
 */
export function PortraitCard() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const canHover = useHoverPointer();

  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const springConfig = { stiffness: 140, damping: 18, mass: 0.6 };
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [4.5, -4.5]), springConfig);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-6, 6]), springConfig);
  const imageX = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), springConfig);
  const imageY = useSpring(useTransform(py, [-0.5, 0.5], [-7, 7]), springConfig);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || !canHover || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative mx-auto w-full max-w-[390px] sm:max-w-[420px] lg:mr-2 lg:max-w-[430px]"
      style={{ perspective: 1400 }}
    >
      {/* Accent disc peeking out behind the print */}
      <div
        aria-hidden="true"
        className="absolute -top-7 -right-5 size-36 rounded-full bg-accent sm:-top-8 sm:-right-7 sm:size-44"
      />
      <div
        aria-hidden="true"
        className="absolute -top-3 -right-1 size-48 rounded-full border border-ink/10 sm:size-56"
      />

      {/* Vertical caption on the rail */}
      <span
        aria-hidden="true"
        className="label-mono absolute top-1/2 -left-[54px] hidden -translate-y-1/2 -rotate-90 text-[10px] whitespace-nowrap text-muted-soft xl:block"
      >
        Portfolio — Vol. 01 · Taguig, PH
      </span>

      <motion.figure
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, y: 34 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.35 }}
        className="relative"
      >
        {/* Solid ink block behind the card — a print registration layer */}
        <div aria-hidden="true" className="absolute inset-0 translate-x-3.5 translate-y-3.5 bg-ink" />

        <div className="portrait-print relative bg-white p-3 sm:p-3.5">
          <div className="relative aspect-[4/5] overflow-hidden bg-white">
            <motion.img
              style={{ x: imageX, y: imageY, scale: 1.07 }}
              src="images/portrait.webp"
              srcSet="images/portrait-640.webp 640w, images/portrait.webp 1100w"
              sizes="(min-width: 1024px) 430px, (min-width: 640px) 480px, 88vw"
              alt={`Portrait of ${profile.name} wearing glasses and a black shirt`}
              width={1100}
              height={1100}
              fetchPriority="high"
              decoding="async"
              draggable={false}
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="flex items-center justify-between gap-3 pt-3.5 pb-1 font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
            <span>Fig. 01 — {profile.shortName}</span>
            <span className="text-ink">2026</span>
          </figcaption>
        </div>

        {/* Taped-on status stamp */}
        <div className="absolute top-9 -left-4 rotate-[-5deg] border border-ink bg-paper px-3 py-1.5 shadow-[3px_3px_0_0_var(--color-ink)] sm:-left-6">
          <span className="label-mono flex items-center gap-2 text-[9.5px] text-ink">
            <span className="size-1.5 rounded-full bg-signal" />
            Open to work
          </span>
        </div>
      </motion.figure>
    </div>
  );
}
