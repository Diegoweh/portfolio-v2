"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";

import { navLinks, profile } from "@/lib/site";

const SECTION_IDS = ["top", ...navLinks.map((link) => link.id)];

export function Nav() {
  const [active, setActive] = useState<string>("top");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    // A section is "active" while it crosses a thin band just above mid-viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    for (const id of SECTION_IDS) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 animate-fade-in">
      <motion.div
        aria-hidden="true"
        className="h-0.5 origin-left bg-accent"
        style={{ scaleX: progress }}
      />
      <div className="mx-auto grid max-w-6xl grid-cols-[auto_1fr] items-center gap-3 px-4 pt-3 sm:px-6 md:grid-cols-[1fr_auto_1fr]">
        <a
          href="#top"
          aria-label={`${profile.name} — back to top`}
          className="flex h-10 w-fit items-center gap-2 rounded-full border border-line bg-ink/85 px-3.5 text-sm font-medium tracking-tight backdrop-blur-xl transition-colors hover:border-line-strong"
        >
          <span className="size-2 rounded-full bg-accent" />
          <span className="hidden sm:inline">Diego Celaya</span>
          <span className="sm:hidden">DC</span>
        </a>

        <nav
          aria-label="Sections"
          className="justify-self-end rounded-full border border-line bg-ink/85 p-1 backdrop-blur-xl md:justify-self-center"
        >
          <ul className="flex items-center">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative block rounded-full px-3 py-1.5 text-sm transition-colors sm:px-4 ${
                      isActive ? "text-fg" : "text-muted hover:text-fg"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-white/10"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <a
          href={profile.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden h-10 items-center justify-self-end rounded-full bg-fg px-4 text-sm font-medium text-ink transition-colors hover:bg-accent md:flex"
        >
          Let&apos;s talk
        </a>
      </div>
    </header>
  );
}
