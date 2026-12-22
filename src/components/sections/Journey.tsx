import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Shell } from "@/components/ui/Shell";
import { extras, timeline } from "@/data/resume";

/**
 * Education & practice timeline, drawn as a single ruled column with a
 * marker on each entry. Stacks into a clean editorial list on mobile.
 */
export function Journey() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="relative overflow-hidden border-t border-line bg-paper py-24 sm:py-28 lg:py-36"
    >
      <Shell>
        <Reveal>
          <SectionIntro index="04" label="Journey" aside="Education & practice" />
        </Reveal>

        <div className="mt-10 grid gap-7 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="lg:col-span-7">
            <h2
              id="journey-title"
              className="max-w-[15ch] font-display text-[clamp(2.7rem,5.2vw,4.6rem)] leading-[0.98] tracking-[-0.02em] text-ink"
            >
              A short road, <em className="text-accent">deliberately taken.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="max-w-[44ch] text-[16px] leading-[1.7] text-muted">
              From a TVL senior high track to BS Information Technology — each step added
              something to the way I build interfaces and think about systems.
            </p>
          </Reveal>
        </div>

        <ol className="mt-12 border-t border-line lg:mt-16">
          {timeline.map((entry, i) => (
            <Reveal key={entry.id} delay={i * 0.05}>
              <li className="group relative grid gap-4 border-b border-line py-8 sm:py-10 lg:grid-cols-12 lg:gap-8 lg:before:absolute lg:before:top-0 lg:before:bottom-0 lg:before:left-[4.5px] lg:before:w-px lg:before:bg-line">
                <div className="lg:col-span-3">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="relative z-10 size-2.5 shrink-0 rounded-full border border-accent bg-paper transition-colors duration-300 group-hover:bg-accent"
                    />
                    <p className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase">
                      {entry.period}
                    </p>
                  </div>
                  <p className="mt-3 pl-[22px] font-mono text-[10px] tracking-[0.14em] text-muted-soft uppercase">
                    {String(i + 1).padStart(2, "0")} — {entry.kind}
                  </p>
                </div>

                <div className="lg:col-span-6">
                  <h3 className="font-display text-[2rem] leading-[1.02] tracking-[-0.015em] text-ink sm:text-[2.45rem]">
                    {entry.title}
                  </h3>
                  <p className="mt-2 text-[14px] font-medium tracking-[-0.005em] text-ink/80">
                    {entry.org}
                    {entry.location ? (
                      <span className="font-normal text-muted"> · {entry.location}</span>
                    ) : null}
                  </p>
                  <p className="mt-3.5 max-w-[58ch] text-[15.5px] leading-[1.7] text-muted">
                    {entry.body}
                  </p>
                </div>

                <div className="lg:col-span-3">
                  <ul className="flex flex-wrap gap-2 lg:justify-end">
                    {entry.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-ink/15 bg-paper-bright px-3 py-1 font-mono text-[10px] tracking-[0.1em] text-ink/70 uppercase"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>

        <div className="mt-12 grid gap-x-8 gap-y-7 border-t border-line pt-8 sm:grid-cols-3">
          {extras.map((item, i) => (
            <Reveal key={item.label} delay={0.05 + i * 0.06}>
              <p className="label-mono text-[9.5px] text-muted-soft">{item.label}</p>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-ink/85">{item.value}</p>
            </Reveal>
          ))}
        </div>
      </Shell>
    </section>
  );
}
