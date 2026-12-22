import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Shell } from "@/components/ui/Shell";
import { Monogram } from "@/components/ui/Monogram";
import { navItems, profile } from "@/data/resume";
import { useLocalTime } from "@/hooks/useLocalTime";
import { useSmoothScroll } from "@/providers/SmoothScrollProvider";

export function Footer() {
  const { scrollTo, scrollToTop } = useSmoothScroll();
  const time = useLocalTime(profile.timeZone);

  return (
    <footer className="tone-dark border-t border-white/10 bg-ink text-cream">
      <Shell tone="dark" className="py-14 sm:py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <Monogram tone="dark" />
              <div className="leading-tight">
                <p className="text-[15px] font-semibold tracking-[-0.01em]">{profile.name}</p>
                <p className="text-[13px] text-cream/50">Web developer & BSIT student</p>
              </div>
            </div>
            <p className="mt-6 max-w-[34ch] text-[15px] leading-relaxed text-cream/60">
              Building clear, useful websites and small systems from Taguig, Philippines.
            </p>
            <p className="label-mono mt-6 text-cream/40">
              Local time · {time} · GMT+8
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="label-mono text-cream/40">Index</p>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollTo(`#${item.id}`);
                    }}
                    className="link-underline text-[15px] text-cream/75 transition-colors hover:text-cream"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="label-mono text-cream/40">Elsewhere</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="link-underline break-all text-[15px] text-cream/75 transition-colors hover:text-cream"
                >
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.resumeUrl}
                  download
                  className="link-underline inline-flex items-center gap-1 text-[15px] text-cream/75 transition-colors hover:text-cream"
                >
                  Download CV (PDF) <ArrowUpRight className="size-3.5" strokeWidth={1.8} />
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollTo("#contact");
                  }}
                  className="link-underline text-[15px] text-cream/75 transition-colors hover:text-cream"
                >
                  Start a conversation
                </a>
              </li>
            </ul>

            <button
              type="button"
              onClick={scrollToTop}
              className="group mt-8 inline-flex items-center gap-2 rounded-full border border-cream/20 px-4 py-2 text-[13px] text-cream/80 transition-colors hover:border-cream/60 hover:text-cream"
            >
              <ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.8} />
              Back to top
            </button>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 font-mono text-[10.5px] uppercase tracking-[0.14em] text-cream/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {profile.name}. All rights reserved.</p>
          <p>Built with React, TypeScript & Tailwind CSS</p>
        </div>
      </Shell>
    </footer>
  );
}
