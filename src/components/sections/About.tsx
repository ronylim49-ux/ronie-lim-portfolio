import { ArrowDown } from "lucide-react";
import { Monogram } from "@/components/ui/Monogram";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Shell } from "@/components/ui/Shell";
import { profile } from "@/data/resume";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative overflow-hidden bg-paper py-24 sm:py-28 lg:py-36"
    >
      <Shell>
        <Reveal>
          <SectionIntro index="01" label="About" aside="A short introduction" />
        </Reveal>

        <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <h2
                id="about-title"
                className="max-w-[15ch] font-display text-[clamp(2.7rem,5.2vw,4.6rem)] leading-[0.98] tracking-[-0.02em] text-ink"
              >
                Still learning. <em className="text-accent">Already building.</em>
              </h2>
            </Reveal>

            <div className="mt-8 max-w-[58ch] space-y-5 text-[17px] leading-[1.72] text-muted">
              {profile.aboutParagraphs.map((paragraph, i) => (
                <Reveal key={paragraph.slice(0, 24)} delay={0.06 + i * 0.08}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <div className="mt-12 grid gap-x-8 gap-y-8 border-t border-line pt-8 sm:grid-cols-3">
              {profile.principles.map((principle, i) => (
                <Reveal key={principle.title} delay={0.08 + i * 0.08}>
                  <article>
                    <span className="label-mono text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 text-[15px] font-semibold tracking-[-0.01em] text-ink">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.65] text-muted">{principle.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <aside className="crop-mark paper-card relative border border-line p-7 sm:p-8">
                <div className="flex items-center justify-between gap-4 border-b border-line pb-5">
                  <span className="label-mono text-muted-soft">At a glance</span>
                  <Monogram size="sm" />
                </div>

                <dl>
                  {profile.atAGlance.map((item) => (
                    <div
                      key={item.label}
                      className="grid gap-1 border-b border-line py-4 sm:grid-cols-[90px_1fr] sm:gap-4"
                    >
                      <dt className="label-mono pt-0.5 text-[9.5px] text-muted-soft">
                        {item.label}
                      </dt>
                      <dd className="text-[15px] leading-[1.55] text-ink">{item.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex items-center justify-between gap-4">
                  <a
                    href={profile.resumeUrl}
                    download
                    className="link-underline inline-flex items-center gap-2 text-[13.5px] font-medium text-ink"
                  >
                    Download one-page CV
                    <ArrowDown className="size-3.5" strokeWidth={2} />
                  </a>
                  <span className="label-mono text-[9.5px] text-muted-soft">PDF</span>
                </div>
              </aside>
            </Reveal>

            <Reveal delay={0.18} className="mt-8 flex items-center gap-5 pl-1">
              <figure className="relative shrink-0 rotate-[-3deg] border border-ink/10 bg-white p-2 pb-1.5 shadow-[0_16px_32px_-18px_rgba(21,23,20,0.45)]">
                <img
                  src="images/candid.webp"
                  alt="School ID photo of Ronie James T. Lim in a light blue uniform"
                  width={660}
                  height={640}
                  loading="lazy"
                  decoding="async"
                  className="h-[112px] w-[116px] object-cover"
                />
              </figure>
              <p className="max-w-[26ch] font-display text-[19px] leading-[1.28] text-muted italic">
                “Grade 12, Monlimar Development Academy — where the eye for detail started.”
              </p>
            </Reveal>
          </div>
        </div>
      </Shell>
    </section>
  );
}
