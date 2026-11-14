"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef } from "react";

/** Decorative hero background: grid, drifting color fields and a cursor-following glow. */
export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(900);
  const y = useMotionValue(260);
  const springX = useSpring(x, { stiffness: 50, damping: 18 });
  const springY = useSpring(y, { stiffness: 50, damping: 18 });
  const glow = useMotionTemplate`radial-gradient(560px circle at ${springX}px ${springY}px, rgb(255 107 61 / 0.16), transparent 65%)`;

  useEffect(() => {
    function onPointerMove(event: PointerEvent) {
      const rect = ref.current?.getBoundingClientRect();
      if (!rect || rect.bottom < 0) return;
      x.set(event.clientX - rect.left);
      y.set(event.clientY - rect.top);
    }
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [x, y]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 animate-fade-in overflow-hidden"
    >
      <div className="absolute -right-[10%] -top-[20%] size-[46rem] animate-drift rounded-full bg-accent/20 blur-[130px]" />
      <div
        className="absolute -left-[15%] top-[35%] size-[38rem] animate-drift rounded-full bg-[#3b5bff]/15 blur-[140px]"
        style={{ animationDelay: "-8s", animationDuration: "22s" }}
      />
      <div className="hero-grid absolute inset-0" />
      <motion.div className="absolute inset-0" style={{ background: glow }} />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-ink to-transparent" />
    </div>
  );
}
