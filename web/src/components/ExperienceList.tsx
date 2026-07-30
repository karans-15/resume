"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import type { Experience } from "@/data/types";

const filters = ["All", "Atlassian", "Uber", "Earlier"] as const;
type Filter = (typeof filters)[number];

function matchesFilter(job: Experience, filter: Filter): boolean {
  if (filter === "All") return true;
  if (filter === "Earlier") return !["Atlassian", "Uber"].includes(job.company);
  return job.company === filter;
}

function ExperienceRow({
  job,
  isOpen,
  onToggle,
}: {
  job: Experience;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-[var(--color-border)]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-start justify-between gap-4 py-5 text-left transition-colors hover:bg-white/[0.02]"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <h3 className="text-[15px] font-medium text-[var(--color-text)]">
              {job.company}
            </h3>
            <span className="text-[13px] text-[var(--color-faint)]">{job.role}</span>
          </div>
          <p className="mt-1 text-xs text-[var(--color-faint)]">
            {job.location}
            {job.tags?.length ? ` · ${job.tags.join(" · ")}` : ""}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-3 pt-0.5">
          <span className="text-xs text-[var(--color-faint)] tabular-nums">
            {job.start} – {job.end}
          </span>
          <motion.span
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.2 }}
            className="text-[var(--color-accent)]"
            aria-hidden
          >
            +
          </motion.span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <ul className="space-y-2.5 pb-6">
              {job.highlights.map((h, i) => (
                <motion.li
                  key={h}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.025 }}
                  className="flex gap-3 text-[14px] leading-relaxed text-[var(--color-muted)]"
                >
                  <span className="mt-[9px] h-px w-3 shrink-0 bg-[var(--color-accent)]/60" />
                  {h}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ExperienceList({ jobs }: { jobs: Experience[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [openId, setOpenId] = useState<string | null>(() => {
    const featured = jobs.find((j) => j.featured);
    return featured ? `${featured.company}-${featured.role}-${featured.start}` : null;
  });

  const filtered = useMemo(
    () => jobs.filter((j) => matchesFilter(j, filter)),
    [jobs, filter],
  );

  const jobKey = (j: Experience) => `${j.company}-${j.role}-${j.start}`;

  return (
    <div>
      <div className="mb-1 flex gap-1 overflow-x-auto pb-1">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`relative px-3 py-2 text-[13px] transition-colors ${
              filter === f
                ? "text-[var(--color-text)]"
                : "text-[var(--color-faint)] hover:text-[var(--color-muted)]"
            }`}
          >
            {f}
            {filter === f && (
              <motion.span
                layoutId="exp-underline"
                className="absolute inset-x-2 bottom-0 h-px bg-[var(--color-accent)]"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {filtered.map((job) => {
            const key = jobKey(job);
            return (
              <ExperienceRow
                key={key}
                job={job}
                isOpen={openId === key}
                onToggle={() => setOpenId(openId === key ? null : key)}
              />
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
