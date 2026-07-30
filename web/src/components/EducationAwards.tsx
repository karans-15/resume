"use client";

import { motion } from "framer-motion";
import type { Award, Education } from "@/data/types";

export function EducationList({ items }: { items: Education[] }) {
  return (
    <div className="space-y-5">
      {items.map((item) => (
        <motion.div
          key={item.school}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-1 sm:flex-row sm:justify-between"
        >
          <div>
            <h3 className="text-[15px] font-medium text-[var(--color-text)]">{item.school}</h3>
            <p className="text-[14px] text-[var(--color-muted)]">{item.degree}</p>
            {item.details && (
              <p className="text-xs text-[var(--color-faint)]">{item.details}</p>
            )}
          </div>
          <div className="text-xs text-[var(--color-faint)] sm:text-right">
            <p>
              {item.start} – {item.end}
            </p>
            <p>{item.location}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function AwardsList({ items }: { items: Award[] }) {
  return (
    <ul className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
      {items.map((item, i) => (
        <motion.li
          key={`${item.org}-${item.title}`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.03 }}
          className="grid gap-1 py-4 sm:grid-cols-[5.5rem_1fr_auto] sm:items-baseline sm:gap-4"
        >
          <span className="text-xs text-[var(--color-accent)]">{item.org}</span>
          {item.href ? (
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] text-[var(--color-text)] hover:text-[var(--color-accent)]"
            >
              {item.title}
            </a>
          ) : (
            <span className="text-[14px] text-[var(--color-text)]">{item.title}</span>
          )}
          <span className="text-xs text-[var(--color-faint)]">{item.date}</span>
        </motion.li>
      ))}
    </ul>
  );
}
