import type { ReactNode } from "react";

import { Reveal } from "@/components/motion";

export function SectionHeading({
  index,
  label,
  children,
}: {
  index: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <Reveal>
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-faint">
        <span className="text-accent">{index}</span> / {label}
      </p>
      <h2 className="mt-5 text-4xl font-medium leading-[1.02] tracking-[-0.035em] sm:text-6xl">
        {children}
      </h2>
    </Reveal>
  );
}

/** Serif italic accent used for one word inside a heading. */
export function Em({ children }: { children: ReactNode }) {
  return (
    <em className="pr-[0.06em] font-serif font-normal tracking-[-0.01em] text-accent">
      {children}
    </em>
  );
}
