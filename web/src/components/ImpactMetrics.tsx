"use client";

import { motion } from "framer-motion";
import { impactMetrics } from "@/data/metrics";

export function ImpactMetrics({ onSelect }: { onSelect?: (storyId: string) => void }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
      {impactMetrics.map((metric, i) => (
        <motion.button
          key={metric.label}
          type="button"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.04 }}
          whileHover={{ y: -3 }}
          onClick={() => metric.storyId && onSelect?.(metric.storyId)}
          className="panel rounded-xl p-4 text-left transition hover:border-[var(--color-accent)]/40"
        >
          <p className="font-display text-2xl text-[var(--color-accent)] sm:text-[1.65rem]">
            {metric.value}
          </p>
          <p className="mt-1 text-[12px] font-medium text-[var(--color-text)]">{metric.label}</p>
          <p className="mt-0.5 text-[11px] text-[var(--color-faint)]">{metric.context}</p>
        </motion.button>
      ))}
    </div>
  );
}
