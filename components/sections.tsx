import { ArrowUpRight, GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/icons";
import { CopyEmail } from "@/components/copy-email";
import { Magnetic, Reveal, ScrollText } from "@/components/motion";
import { ProjectCard } from "@/components/project-card";
import { Em, SectionHeading } from "@/components/section-heading";
import { aboutText, capabilities, profile, projects, stack } from "@/lib/site";

const SECTION = "mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 sm:py-32";

export function Work() {
  return (
    <section id="work" className={SECTION}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading index="01" label="Work">
          Selected <Em>work</Em>
        </SectionHeading>
        <Reveal delay={0.1}>
          <p className="max-w-xs text-muted">
            {projects.length} products, live and in production. Every one is open — go click
            around.
          </p>
        </Reveal>
      </div>

      <div className="mt-14 space-y-6 sm:mt-20 sm:space-y-10">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className={SECTION}>
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading index="02" label="About">
              About <Em>me</Em>
            </SectionHeading>
            <Reveal delay={0.1}>
              <dl className="mt-10 divide-y divide-line border-y border-line text-sm">
                {[
                  ["Based in", profile.location],
                  ["Focus", "Full-stack web apps"],
                  ["Core", "React · Next.js · TypeScript"],
                ].map(([term, detail]) => (
                  <div key={term} className="flex justify-between gap-6 py-3.5">
                    <dt className="font-mono text-xs uppercase tracking-[0.18em] text-faint">
                      {term}
                    </dt>
                    <dd className="text-right text-muted">{detail}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <ScrollText
            text={aboutText}
            className="text-2xl font-medium leading-[1.3] tracking-[-0.02em] sm:text-[2rem]"
          />

          <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {capabilities.map((capability, index) => (
              <li key={capability.title} className="bg-ink">
                <Reveal
                  delay={index * 0.1}
                  className="h-full p-6 transition-colors duration-500 hover:bg-surface"
                >
                  <span className="font-mono text-xs text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 text-lg font-medium tracking-tight">{capability.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{capability.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section id="stack" className={SECTION}>
      <SectionHeading index="03" label="Stack">
        Tools I <Em>build</Em> with
      </SectionHeading>

      <div className="mt-14 grid gap-6 sm:mt-20 md:grid-cols-3">
        {stack.map((group, groupIndex) => (
          <Reveal
            key={group.title}
            delay={groupIndex * 0.12}
            className="rounded-3xl border border-line bg-surface p-6 sm:p-8"
          >
            <h3 className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] text-faint">
              {group.title}
              <span className="text-accent">{String(group.items.length).padStart(2, "0")}</span>
            </h3>
            <ul className="mt-6 divide-y divide-line">
              {group.items.map((item) => (
                <li
                  key={item.name}
                  className="group/item flex items-baseline justify-between gap-4 py-3.5"
                >
                  <span className="text-lg font-medium tracking-tight transition-transform duration-300 ease-out-expo group-hover/item:translate-x-1.5 group-hover/item:text-accent">
                    {item.name}
                  </span>
                  <span className="text-right text-xs text-faint">{item.note}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const CONTACT_LINKS = [
  {
    label: "WhatsApp",
    value: profile.phoneDisplay,
    href: profile.whatsapp,
    Icon: WhatsAppIcon,
  },
  {
    label: "LinkedIn",
    value: profile.linkedinHandle,
    href: profile.linkedin,
    Icon: LinkedInIcon,
  },
  {
    label: "GitHub",
    value: profile.githubHandle,
    href: profile.github,
    Icon: GitHubIcon,
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative isolate overflow-hidden border-t border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[30%] left-1/2 -z-10 size-[30rem] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px] sm:-bottom-[45%] sm:size-[56rem] sm:blur-[150px]"
      />
      <div className={SECTION}>
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-faint">
            <span className="text-accent">04</span> / Contact
          </p>
          <h2 className="mt-6 max-w-4xl text-[clamp(2.6rem,8vw,6.5rem)] font-medium leading-[0.98] tracking-[-0.045em]">
            Have a project in mind? Let&apos;s <Em>talk</Em>.
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 flex flex-wrap items-center gap-3">
          <Magnetic>
            <a
              href={`mailto:${profile.email}`}
              className="group flex h-14 items-center gap-3 rounded-full bg-fg pl-7 pr-6 text-base font-medium text-ink transition-colors hover:bg-accent"
            >
              {profile.email}
              <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Magnetic>
          <CopyEmail email={profile.email} />
        </Reveal>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {CONTACT_LINKS.map(({ label, value, href, Icon }, index) => (
            <li key={label} className="bg-ink">
              <Reveal delay={index * 0.08} className="h-full">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full items-center justify-between gap-4 p-6 transition-colors duration-500 hover:bg-surface"
                >
                  <span className="flex items-center gap-4">
                    <span className="flex size-11 items-center justify-center rounded-full border border-line text-muted transition-colors duration-300 group-hover:border-accent group-hover:text-accent">
                      <Icon className="size-4.5" />
                    </span>
                    <span>
                      <span className="block font-mono text-xs uppercase tracking-[0.18em] text-faint">
                        {label}
                      </span>
                      <span className="mt-1 block font-medium tracking-tight">{value}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="size-5 text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 font-mono text-xs uppercase tracking-[0.18em] text-faint sm:px-6">
        <p>© 2026 {profile.name}</p>
        <p className="hidden md:block">Built with Next.js, Tailwind CSS &amp; Motion</p>
        <a href="#top" className="transition-colors hover:text-fg">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
