"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { SkillCategory } from "@/data/types";

export function SkillsGrid({ categories }: { categories: SkillCategory[] }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="flex flex-wrap gap-1 border-b border-[var(--color-border)]">
        {categories.map((cat, i) => (
          <button
            key={cat.name}
            type="button"
            onClick={() => setActive(i)}
            className={`relative px-3 py-2.5 text-[13px] transition ${
              active === i
                ? "text-[var(--color-text)]"
                : "text-[var(--color-faint)] hover:text-[var(--color-muted)]"
            }`}
          >
            {cat.name.replace(" Engineering", "")}
            {active === i && (
              <motion.span
                layoutId="skill-underline"
                className="absolute inset-x-2 bottom-0 h-px bg-[var(--color-accent)]"
              />
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="pt-5"
        >
          <div className="flex flex-wrap gap-2">
            {categories[active].items.map((skill) => (
              <span
                key={skill}
                className="border border-[var(--color-border)] px-3 py-1.5 text-[13px] text-[var(--color-muted)] transition hover:border-[var(--color-accent)]/40 hover:text-[var(--color-text)]"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
