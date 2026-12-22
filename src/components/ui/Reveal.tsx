import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/cn";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
};

/** Fade-and-rise once when the element scrolls into view. */
export function Reveal({ children, className, delay = 0, y = 26, once = true }: RevealProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "0px 0px -10% 0px" }}
      transition={{
        duration: reduced ? 0.3 : 0.9,
        ease: EASE_OUT,
        delay: reduced ? 0 : delay,
      }}
    >
      {children}
    </motion.div>
  );
}

type MaskLineProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

/** Masked line reveal used for large display type on first paint. */
export function MaskLine({ children, delay = 0, className }: MaskLineProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <span className={cn("block", className)}>{children}</span>;
  }

  return (
    <span
      className={cn(
        "-mr-[0.08em] -mb-[0.1em] block overflow-hidden pr-[0.08em] pb-[0.1em]",
        className,
      )}
    >
      <motion.span
        className="block will-change-transform"
        initial={{ y: "112%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.15, ease: EASE_OUT, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}
