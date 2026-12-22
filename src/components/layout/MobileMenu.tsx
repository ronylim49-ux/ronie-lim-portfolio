import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { useRef, type MouseEvent } from "react";
import { navItems, profile } from "@/data/resume";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useLocalTime } from "@/hooks/useLocalTime";
import { useScrollLock } from "@/hooks/useScrollLock";
import { EASE_OUT } from "@/lib/motion";
import { useSmoothScroll } from "@/providers/SmoothScrollProvider";
import { ButtonLink } from "@/components/ui/Button";
import { Monogram } from "@/components/ui/Monogram";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  active: string;
};

export function MobileMenu({ open, onClose, active }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();
  const time = useLocalTime(profile.timeZone);

  useScrollLock(open);
  useFocusTrap(panelRef, open, { onEscape: onClose });

  const go = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    onClose();
    window.setTimeout(() => scrollTo(`#${id}`), 300);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="tone-dark fixed inset-0 z-[80] flex flex-col overflow-hidden bg-ink text-cream lg:hidden"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
        >
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-24 size-72 rounded-full bg-accent/15 blur-3xl" />

          <div className="relative flex h-[72px] shrink-0 items-center justify-between border-b border-white/10 px-6 sm:px-8">
            <div className="flex items-center gap-3">
              <Monogram tone="dark" />
              <div className="leading-tight">
                <p className="text-[15px] font-semibold">Ronie Lim</p>
                <p className="label-mono text-[9.5px] text-cream/45">Menu</p>
              </div>
            </div>
            <button
              type="button"
              data-autofocus
              onClick={onClose}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-cream/20 px-4 text-[13px] font-medium text-cream transition-colors hover:border-cream/60"
            >
              Close <X className="size-4" strokeWidth={2} />
            </button>
          </div>

          <nav aria-label="Mobile" className="relative flex-1 overflow-y-auto px-6 pt-4 sm:px-8">
            <ul>
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.08 + i * 0.05 }}
                  className="border-b border-white/10"
                >
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => go(event, item.id)}
                    aria-current={active === item.id ? "location" : undefined}
                    className="group flex items-baseline justify-between py-4"
                  >
                    <span className="font-display text-[2.35rem] leading-none tracking-[-0.01em] sm:text-5xl">
                      {item.label}
                    </span>
                    <span className="flex items-center gap-3">
                      <span className="label-mono text-cream/35">{item.index}</span>
                      <ArrowUpRight
                        className={
                          active === item.id
                            ? "size-5 text-accent-bright"
                            : "size-5 text-cream/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-bright"
                        }
                        strokeWidth={1.6}
                      />
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </nav>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.28, duration: 0.5 }}
            className="relative shrink-0 border-t border-white/10 px-6 py-5 sm:px-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="label-mono text-cream/40">Based in {profile.location}</p>
                <p className="mt-1 text-[15px] text-cream/85">{time} local time</p>
              </div>
              <ButtonLink href={profile.resumeUrl} download variant="cream" size="md">
                Download CV <ArrowUpRight className="size-4" strokeWidth={2} />
              </ButtonLink>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
