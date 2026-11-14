"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef, type CSSProperties, type PointerEvent } from "react";

import { ArrowUpRight, GitHubIcon } from "@/components/icons";
import type { Project } from "@/lib/site";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // The screenshot is taller than its frame and slides as the card crosses the viewport.
  const imageY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const flipped = index % 2 === 1;

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 56 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
      <article
        ref={ref}
        onPointerMove={onPointerMove}
        style={{ "--glow": project.accent } as CSSProperties}
        className="group relative grid overflow-hidden rounded-3xl border border-line bg-surface transition-colors duration-500 hover:border-line-strong lg:grid-cols-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(560px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--glow) 18%, transparent), transparent 65%)",
          }}
        />

        <div
          className={`relative flex flex-col justify-between gap-10 p-6 sm:p-10 lg:col-span-5 ${
            flipped ? "lg:order-2" : ""
          }`}
        >
          <div>
            <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] text-faint">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>{project.category}</span>
            </div>
            <h3 className="mt-8 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
              {project.name}
            </h3>
            <p className="mt-4 leading-relaxed text-muted">{project.summary}</p>
            <ul className="mt-6 space-y-2.5 text-sm text-muted">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-[0.55em] size-1 shrink-0 rounded-full"
                    style={{ background: project.accent }}
                  />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ul className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.7rem] text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link flex h-11 items-center gap-2 rounded-full bg-fg pl-5 pr-4 text-sm font-medium text-ink transition-colors hover:bg-accent"
              >
                Visit site
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
              </a>
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 items-center gap-2.5 rounded-full border border-line-strong px-5 text-sm font-medium transition-colors hover:border-fg hover:bg-white/5"
                >
                  <GitHubIcon className="size-4" />
                  Source
                </a>
              )}
            </div>
          </div>
        </div>

        <div
          className={`relative p-4 pt-0 sm:p-6 sm:pt-0 lg:col-span-7 lg:flex lg:items-center lg:pt-6 ${
            flipped ? "lg:pr-0" : "lg:pl-0"
          }`}
        >
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.name} — ${project.liveLabel}`}
            className="block w-full overflow-hidden rounded-xl border border-line bg-raised shadow-2xl shadow-black/40 transition-transform duration-700 ease-out-expo group-hover:-translate-y-1"
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
              <div aria-hidden="true" className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
              </div>
              <span className="mx-auto truncate rounded-md bg-white/5 px-3 py-1 font-mono text-[0.7rem] text-faint">
                {project.liveLabel}
              </span>
              <ArrowUpRight className="size-3.5 text-faint transition-colors group-hover:text-fg" />
            </div>
            <div className="relative aspect-16/10 overflow-hidden">
              <motion.div className="absolute inset-x-0 -inset-y-[6%]" style={{ y: imageY }}>
                <Image
                  src={project.image}
                  alt={`Screenshot of the ${project.name} website`}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 640px, 100vw"
                  className="object-cover object-top transition-transform duration-1000 ease-out-expo group-hover:scale-[1.04]"
                />
              </motion.div>
            </div>
          </a>
        </div>
      </article>
    </motion.div>
  );
}
