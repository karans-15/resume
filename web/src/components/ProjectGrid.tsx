"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import type { Project } from "@/data/types";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const tags = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set)];
  }, [projects]);

  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<string | null>(null);

  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.tags.includes(filter));

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-1">
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setFilter(tag)}
            className={`relative px-3 py-1.5 text-[13px] transition ${
              filter === tag
                ? "text-[var(--color-text)]"
                : "text-[var(--color-faint)] hover:text-[var(--color-muted)]"
            }`}
          >
            {tag}
            {filter === tag && (
              <motion.span
                layoutId="proj-filter"
                className="absolute inset-x-2 bottom-0 h-px bg-[var(--color-accent)]"
              />
            )}
          </button>
        ))}
      </div>

      <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => {
            const isOpen = open === project.slug;
            return (
              <motion.button
                key={project.slug}
                type="button"
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpen(isOpen ? null : project.slug)}
                className="block w-full py-5 text-left transition hover:bg-white/[0.02]"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[15px] font-medium text-[var(--color-text)]">
                    {project.title}
                  </h3>
                  <span className="text-xs text-[var(--color-faint)]">{project.period}</span>
                </div>
                <p className="mt-1.5 text-[14px] text-[var(--color-muted)]">{project.summary}</p>
                <p className="mt-2 text-xs text-[var(--color-faint)]">
                  {(project.stack ?? project.tags).join(" · ")}
                </p>
                <AnimatePresence>
                  {isOpen && (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="mt-3 space-y-1.5 overflow-hidden"
                    >
                      {project.bullets.map((b) => (
                        <li key={b} className="text-[13px] text-[var(--color-muted)]">
                          — {b}
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
