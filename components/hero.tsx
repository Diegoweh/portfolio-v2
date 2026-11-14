import { ArrowDown, GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/icons";
import { HeroBackdrop } from "@/components/hero-backdrop";
import { Magnetic } from "@/components/motion";
import { profile } from "@/lib/site";

const HEADLINE: { text: string; accent?: boolean }[] = [
  { text: "Full-stack" },
  { text: "developer" },
  { text: "building" },
  { text: "fast," },
  { text: "polished", accent: true },
  { text: "web" },
  { text: "products." },
];

const HEADLINE_START_MS = 250;
const WORD_STAGGER_MS = 70;
const AFTER_HEADLINE_MS = HEADLINE_START_MS + HEADLINE.length * WORD_STAGGER_MS;

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden pb-8 pt-32"
    >
      <HeroBackdrop />

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div
          className="flex animate-fade-up flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.18em] text-muted"
          style={{ animationDelay: "100ms" }}
        >
          {/* <span className="flex items-center gap-2.5 rounded-full border border-line bg-white/5 px-3 py-1.5 text-fg">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping-slow rounded-full bg-emerald-400" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            Available for new projects
          </span> */}
          {/* <span>{profile.location}</span> */}
        </div>

        <h1 className="mt-8 max-w-5xl text-[clamp(2.6rem,7.6vw,6.25rem)] font-medium leading-[0.98] tracking-[-0.045em]">
          <span className="sr-only">
            {profile.name} — {HEADLINE.map((word) => word.text).join(" ")}
          </span>
          <span aria-hidden="true">
            {HEADLINE.map((word, index) => (
              <span
                key={word.text}
                className="-mb-[0.14em] mr-[0.22em] inline-block overflow-hidden pb-[0.14em] align-bottom"
              >
                <span
                  className={`inline-block origin-bottom-left animate-rise ${
                    word.accent
                      ? "pr-[0.08em] font-serif font-normal italic tracking-[-0.02em] text-accent"
                      : ""
                  }`}
                  style={{ animationDelay: `${HEADLINE_START_MS + index * WORD_STAGGER_MS}ms` }}
                >
                  {word.text}
                </span>
              </span>
            ))}
          </span>
        </h1>

        <div className="mt-10 grid gap-8 md:grid-cols-[minmax(0,34rem)_1fr] md:items-end">
          <p
            className="animate-fade-up text-lg leading-relaxed text-muted sm:text-xl"
            style={{ animationDelay: `${AFTER_HEADLINE_MS}ms` }}
          >
            I&apos;m <span className="text-fg">Diego Celaya</span>. I design and ship production
            web apps end to end with React, Next.js, TypeScript, PostgreSQL and Python.
          </p>

          <div
            className="flex animate-fade-up flex-wrap items-center gap-3 md:justify-end"
            style={{ animationDelay: `${AFTER_HEADLINE_MS + 120}ms` }}
          >
            <Magnetic>
              <a
                href="#work"
                className="group flex h-12 items-center gap-2 rounded-full bg-fg pl-6 pr-5 text-sm font-medium text-ink transition-colors hover:bg-accent"
              >
                View selected work
                <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center gap-2.5 rounded-full border border-line-strong px-6 text-sm font-medium transition-colors hover:border-fg hover:bg-white/5"
              >
                <WhatsAppIcon className="size-4" />
                WhatsApp
              </a>
            </Magnetic>
          </div>
        </div>

        <div
          className="mt-14 flex animate-fade-up items-center justify-between border-t border-line pt-5 font-mono text-xs uppercase tracking-[0.18em] text-faint"
          style={{ animationDelay: `${AFTER_HEADLINE_MS + 240}ms` }}
        >
          <a href="#work" className="group flex items-center gap-3 transition-colors hover:text-fg">
            <span className="relative block h-8 w-px overflow-hidden bg-line-strong">
              <span className="absolute inset-0 animate-scroll-hint bg-accent" />
            </span>
            Scroll
          </a>
          <div className="flex items-center gap-1">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex size-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-fg"
            >
              <GitHubIcon className="size-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex size-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-fg"
            >
              <LinkedInIcon className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
