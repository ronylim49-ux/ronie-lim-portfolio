import { Check, Copy, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Shell } from "@/components/ui/Shell";
import { profile } from "@/data/resume";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { useLocalTime } from "@/hooks/useLocalTime";
import { cn } from "@/lib/cn";

const cornerTicks = [
  "-top-px -left-px border-t border-l",
  "-top-px -right-px border-t border-r",
  "-bottom-px -left-px border-b border-l",
  "-bottom-px -right-px border-b border-r",
];

export function Contact() {
  const { copied, copy } = useCopyToClipboard(2200);
  const time = useLocalTime(profile.timeZone);
  const [draftOpened, setDraftOpened] = useState(false);

  const handleCopy = () => {
    void copy(profile.email);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !email || !message) return;

    const subject = encodeURIComponent(`Hello Ronie — ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setDraftOpened(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="tone-dark relative overflow-hidden bg-ink py-24 text-cream sm:py-28 lg:py-36"
    >
      {/* Drafting grid + a warm glow under the form */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(to_right,rgba(243,239,230,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(243,239,230,0.035)_1px,transparent_1px)] [background-size:88px_88px] [mask-image:radial-gradient(ellipse_75%_65%_at_25%_30%,black,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-44 -left-36 size-[520px] rounded-full bg-accent/[0.14] blur-[120px]"
      />

      <Shell tone="dark" className="relative">
        <Reveal>
          <SectionIntro index="05" label="Contact" tone="dark" aside="Open to OJT & freelance" />
        </Reveal>

        <div className="mt-10 grid gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Left: invitation + direct email */}
          <div className="lg:col-span-6">
            <Reveal>
              <h2
                id="contact-title"
                className="max-w-[13ch] font-display text-[clamp(3rem,5.8vw,5.1rem)] leading-[0.94] tracking-[-0.025em] text-cream"
              >
                Let&rsquo;s make something <em className="text-accent-bright">useful.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="mt-7 max-w-[46ch] text-[17px] leading-[1.7] text-cream/60">
                I&rsquo;m looking for OJT and internship placements, freelance front-end work and
                projects that push me to learn. Tell me what you&rsquo;re building, and
                I&rsquo;ll get back to you.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-11 border-t border-white/12 pt-7">
                <p className="label-mono text-[9.5px] text-cream/40">Email me directly</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-4">
                  <a
                    href={`mailto:${profile.email}`}
                    className="link-underline break-all font-display text-[clamp(1.65rem,3vw,2.35rem)] leading-tight tracking-[-0.01em] text-cream transition-colors duration-300 hover:text-accent-bright"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className={cn(
                      "inline-flex h-9 shrink-0 items-center gap-2 rounded-full border px-4 text-[12.5px] font-medium transition-colors duration-300",
                      copied
                        ? "border-signal/60 bg-signal/10 text-cream"
                        : "border-white/20 text-cream/75 hover:border-white/55 hover:text-cream",
                    )}
                  >
                    {copied ? (
                      <Check className="size-3.5 text-signal" strokeWidth={2.2} />
                    ) : (
                      <Copy className="size-3.5" strokeWidth={1.9} />
                    )}
                    {copied ? "Copied" : "Copy email"}
                  </button>
                  <span role="status" aria-live="polite" className="sr-only">
                    {copied ? `${profile.email} copied to clipboard` : ""}
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-white/12 pt-7 sm:max-w-[460px]">
                <div>
                  <dt className="label-mono text-[9.5px] text-cream/40">Based in</dt>
                  <dd className="mt-2 text-[15px] leading-snug text-cream/80">{profile.location}</dd>
                </div>
                <div>
                  <dt className="label-mono text-[9.5px] text-cream/40">Local time</dt>
                  <dd className="mt-2 text-[15px] leading-snug text-cream/80">{time} · GMT+8</dd>
                </div>
                <div className="col-span-2">
                  <dt className="label-mono text-[9.5px] text-cream/40">Availability</dt>
                  <dd className="mt-2 flex items-start gap-2.5 text-[15px] leading-snug text-cream/80">
                    <span
                      aria-hidden="true"
                      className="animate-breathe mt-[7px] size-2 shrink-0 rounded-full bg-signal"
                    />
                    {profile.availability}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          {/* Right: compose a message in the visitor's own mail app */}
          <Reveal delay={0.14} className="lg:col-span-6">
            <div className="relative border border-white/12 bg-ink-soft/85 p-6 sm:p-8 lg:p-9">
              {cornerTicks.map((tick) => (
                <span
                  key={tick}
                  aria-hidden="true"
                  className={cn("absolute size-3.5 border-accent-bright", tick)}
                />
              ))}

              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-[1.9rem] leading-none tracking-[-0.01em] text-cream">
                  Send a note
                </h3>
                <p className="font-mono text-[10px] tracking-[0.14em] text-cream/35 uppercase">
                  Opens in your email app
                </p>
              </div>
              <p className="mt-3 max-w-[44ch] text-[14px] leading-[1.65] text-cream/50">
                Fill this in and I&rsquo;ll draft the email for you — nothing is sent or stored
                from this page.
              </p>

              <form onSubmit={handleSubmit} className="mt-8">
                <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="label-mono text-[9.5px] text-cream/45"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      className="field-input mt-1"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="label-mono text-[9.5px] text-cream/45"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      className="field-input mt-1"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <label
                    htmlFor="contact-message"
                    className="label-mono text-[9.5px] text-cream/45"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    placeholder="A little about the role, project or idea…"
                    className="field-input mt-1 resize-none"
                  />
                </div>

                <div className="mt-8">
                  <Button type="submit" variant="cream" size="lg" className="w-full sm:w-auto">
                    Open email draft
                    <Send
                      className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      strokeWidth={1.9}
                    />
                  </Button>
                </div>

                <div role="status" aria-live="polite" className="mt-6 empty:hidden">
                  {draftOpened ? (
                    <p className="border-l-2 border-signal pl-3.5 text-[13.5px] leading-[1.6] text-cream/70">
                      Your email app should be opening with the message ready to send. If nothing
                      happens, write to{" "}
                      <a href={`mailto:${profile.email}`} className="link-underline text-cream">
                        {profile.email}
                      </a>{" "}
                      directly.
                    </p>
                  ) : null}
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </Shell>
    </section>
  );
}
