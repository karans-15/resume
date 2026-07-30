"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { stories, themes } from "@/data/stories";
import type { Story } from "@/data/types";

function StoryCard({
  story,
  active,
  onSelect,
}: {
  story: Story;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full border-l-2 px-4 py-3.5 text-left transition ${
        active
          ? "border-[var(--color-accent)] bg-[var(--color-accent-dim)]"
          : "border-transparent hover:border-[var(--color-border-hover)] hover:bg-white/[0.02]"
      }`}
    >
      <p className="text-[11px] tracking-wide text-[var(--color-faint)] uppercase">
        {story.theme} · {story.company}
      </p>
      <p
        className={`mt-1 text-sm font-medium ${
          active ? "text-[var(--color-accent)]" : "text-[var(--color-text)]"
        }`}
      >
        {story.title}
      </p>
      <p className="mt-1 line-clamp-2 text-xs text-[var(--color-muted)]">{story.hook}</p>
    </button>
  );
}

function StoryDetail({ story }: { story: Story }) {
  return (
    <motion.div
      key={story.id}
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -8 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="space-y-6"
    >
      <div>
        <p className="text-[12px] text-[var(--color-accent)]">
          {story.company} · {story.period}
        </p>
        <h3 className="font-display mt-2 text-3xl font-medium tracking-tight text-[var(--color-text)]">
          {story.title}
        </h3>
        <p className="mt-3 text-lg text-[var(--color-muted)] italic">{story.hook}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {story.metrics.map((m) => (
          <div key={m.label} className="panel rounded-lg px-3 py-3">
            <p className="font-display text-xl text-[var(--color-accent)]">{m.value}</p>
            <p className="mt-0.5 text-[11px] text-[var(--color-faint)]">{m.label}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.16em] text-[var(--color-accent-2)] uppercase">
            Problem
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-muted)]">
            {story.problem}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-semibold tracking-[0.16em] text-[var(--color-accent-2)] uppercase">
            Approach
          </p>
          <ul className="mt-2 space-y-2">
            {story.approach.map((step) => (
              <li
                key={step}
                className="flex gap-3 text-[15px] leading-relaxed text-[var(--color-muted)]"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent)]" />
                {step}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[11px] font-semibold tracking-[0.16em] text-[var(--color-accent-2)] uppercase">
            Outcome
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-text)]">
            {story.outcome}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {story.stack.map((s) => (
          <span
            key={s}
            className="border border-[var(--color-border)] px-2.5 py-1 text-[11px] text-[var(--color-faint)]"
          >
            {s}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export function StoryExplorer({
  initialId,
  onStoryChange,
}: {
  initialId?: string;
  onStoryChange?: (id: string) => void;
}) {
  const [theme, setTheme] = useState<(typeof themes)[number]>("All");
  const [activeId, setActiveId] = useState(initialId ?? stories[0].id);

  const filtered = useMemo(
    () => (theme === "All" ? stories : stories.filter((s) => s.theme === theme)),
    [theme],
  );

  const active: Story =
    filtered.find((s) => s.id === activeId) ?? filtered[0] ?? stories[0];

  const select = (id: string) => {
    setActiveId(id);
    onStoryChange?.(id);
  };

  // Keep selection valid when theme changes
  const safeActive =
    filtered.some((s) => s.id === active.id) ? active : filtered[0] ?? stories[0];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-1">
        {themes.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => {
              setTheme(t);
              const next = t === "All" ? stories[0] : stories.find((s) => s.theme === t);
              if (next) select(next.id);
            }}
            className={`relative px-3 py-1.5 text-[13px] transition ${
              theme === t
                ? "text-[var(--color-text)]"
                : "text-[var(--color-faint)] hover:text-[var(--color-muted)]"
            }`}
          >
            {t}
            {theme === t && (
              <motion.span
                layoutId="theme-bar"
                className="absolute inset-x-2 bottom-0 h-px bg-[var(--color-accent)]"
              />
            )}
          </button>
        ))}
      </div>

      <div className="panel grid overflow-hidden rounded-xl lg:grid-cols-[240px_1fr] lg:items-stretch">
        {/* Height comes from the detail column; sidebar fills that height and scrolls. */}
        <div className="relative max-h-[50vh] overflow-hidden border-b border-[var(--color-border)] lg:max-h-none lg:min-h-0 lg:border-r lg:border-b-0">
          <div className="h-full max-h-[50vh] overflow-y-auto lg:absolute lg:inset-0 lg:max-h-none">
            {filtered.map((story) => (
              <StoryCard
                key={story.id}
                story={story}
                active={story.id === safeActive.id}
                onSelect={() => select(story.id)}
              />
            ))}
          </div>
        </div>
        <div className="min-h-0 p-6 sm:p-8">
          <AnimatePresence mode="wait">
            <StoryDetail key={safeActive.id} story={safeActive} />
          </AnimatePresence>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={filtered.indexOf(safeActive) <= 0}
          onClick={() => {
            const i = filtered.indexOf(safeActive);
            if (i > 0) select(filtered[i - 1].id);
          }}
          className="text-[13px] text-[var(--color-faint)] transition enabled:hover:text-[var(--color-accent)] disabled:opacity-30"
        >
          ← Prev
        </button>
        <p className="text-xs text-[var(--color-faint)]">
          {filtered.indexOf(safeActive) + 1} / {filtered.length}
        </p>
        <button
          type="button"
          disabled={filtered.indexOf(safeActive) >= filtered.length - 1}
          onClick={() => {
            const i = filtered.indexOf(safeActive);
            if (i < filtered.length - 1) select(filtered[i + 1].id);
          }}
          className="text-[13px] text-[var(--color-faint)] transition enabled:hover:text-[var(--color-accent)] disabled:opacity-30"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
