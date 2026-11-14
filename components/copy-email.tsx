"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { CheckIcon, CopyIcon } from "@/components/icons";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timeout);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard access can be denied; the mailto link next to this button still works.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="flex h-14 cursor-pointer items-center gap-2.5 overflow-hidden rounded-full border border-line-strong px-6 text-base font-medium transition-colors hover:border-fg hover:bg-white/5"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "copied" : "copy"}
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -14, opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="flex items-center gap-2.5"
        >
          {copied ? (
            <>
              <CheckIcon className="size-4.5 text-emerald-400" />
              Copied
            </>
          ) : (
            <>
              <CopyIcon className="size-4.5" />
              Copy email
            </>
          )}
        </motion.span>
      </AnimatePresence>
      <span aria-live="polite" className="sr-only">
        {copied ? "Email address copied" : ""}
      </span>
    </button>
  );
}
