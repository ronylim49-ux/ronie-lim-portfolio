import { motion } from "motion/react";
import { Download, Menu, Search } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ButtonLink } from "@/components/ui/Button";
import { Monogram } from "@/components/ui/Monogram";
import { navItems, profile } from "@/data/resume";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/cn";
import { useSmoothScroll } from "@/providers/SmoothScrollProvider";

const SECTION_IDS = ["top", ...navItems.map((item) => item.id)] as const;

type HeaderProps = {
  onOpenPalette: () => void;
};

export function Header({ onOpenPalette }: HeaderProps) {
  const [scrolled, setScrolled] = useState(() => window.scrollY > 16);
  const [menuOpen, setMenuOpen] = useState(false);
  const shortcut = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent)
    ? "⌘K"
    : "Ctrl K";
  const active = useActiveSection(SECTION_IDS);
  const { scrollTo, scrollToTop } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setMenuOpen(false);
    scrollTo(`#${id}`);
  };

  const solid = scrolled || menuOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500",
          solid
            ? "border-line bg-paper/95 backdrop-blur-xl backdrop-saturate-150"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-[72px] w-full max-w-[1320px] items-center justify-between px-6 sm:px-8 lg:h-[80px] lg:px-12 xl:px-14">
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              scrollToTop();
            }}
            className="group flex items-center gap-3 rounded-md"
            aria-label="Ronie Lim — back to top"
          >
            <Monogram className="transition-transform duration-500 group-hover:-rotate-6" />
            <span className="flex flex-col leading-tight">
              <span className="text-[15px] font-semibold tracking-[-0.015em] text-ink">
                Ronie Lim
              </span>
              <span className="label-mono hidden text-[9px] tracking-[0.15em] text-muted-soft sm:block">
                Web developer
              </span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {navItems.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(event) => go(event, item.id)}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "relative inline-block py-2 text-[14px] tracking-[-0.005em] transition-colors duration-300",
                        isActive ? "text-ink" : "text-muted hover:text-ink",
                      )}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-indicator"
                          className="absolute inset-x-0 -bottom-[3px] h-[2px] rounded-full bg-accent"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label={`Open quick navigation (${shortcut})`}
              aria-keyshortcuts="Control+K Meta+K"
              className="hidden h-9 items-center gap-2 rounded-full border border-ink/15 px-3.5 text-[12.5px] text-muted transition-colors duration-300 hover:border-ink/35 hover:bg-paper-bright hover:text-ink md:inline-flex"
            >
              <Search className="size-3.5" strokeWidth={1.9} />
              <span>Jump to</span>
              <kbd className="ml-1 rounded border border-ink/15 bg-paper px-1.5 py-0.5 font-mono text-[10px] leading-none tracking-normal text-muted">
                {shortcut}
              </kbd>
            </button>

            <ButtonLink
              href={profile.resumeUrl}
              download
              variant="outline"
              size="sm"
              className="hidden sm:inline-flex"
            >
              <Download className="size-3.5" strokeWidth={2} />
              <span className="hidden xl:inline">Download CV</span>
              <span className="xl:hidden">CV</span>
            </ButtonLink>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="inline-flex h-9 items-center gap-2 rounded-full border border-ink/20 px-4 text-[13px] font-medium text-ink transition-colors hover:bg-paper-bright lg:hidden"
            >
              Menu <Menu className="size-4" strokeWidth={1.9} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} active={active} />
    </>
  );
}
