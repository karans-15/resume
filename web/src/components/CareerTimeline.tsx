"use client";

import { motion } from "framer-motion";
import { timeline } from "@/data/timeline";
import type { TimelineEvent } from "@/data/types";

/** Brand-approximate colors (readable on dark UI). */
const orgColor: Record<TimelineEvent["org"], string> = {
  atlassian: "#2684FF", // Atlassian Blue
  uber: "#FFFFFF", // Uber black/white — white for dark bg
  bits: "#A41E34", // BITS maroon
  gfactors: "#4F46E5", // product-indigo (no public primary; distinct)
  jar: "#E6B800", // Jar / gold-savings yellow
  infosys: "#7B2D8E", // Infosys purple
  william: "#1E6BB8", // William O'Neil navy (lightened for dark UI)
};

const orgLabel: Record<TimelineEvent["org"], string> = {
  bits: "BITS",
  william: "William O'Neil",
  infosys: "Infosys",
  gfactors: "GFactors",
  jar: "Jar",
  uber: "Uber",
  atlassian: "Atlassian",
};

export function CareerTimeline() {
  const legendOrgs = (
    ["atlassian", "uber", "bits", "gfactors", "jar", "infosys", "william"] as const
  ).filter((org) => timeline.some((e) => e.org === org));

  return (
    <div className="relative space-y-6">
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        {legendOrgs.map((org) => (
          <span key={org} className="flex items-center gap-1.5 text-[11px] text-[var(--color-faint)]">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: orgColor[org] }}
            />
            {orgLabel[org]}
          </span>
        ))}
      </div>

      <div className="relative">
        <div className="absolute top-2 bottom-2 left-[4.5rem] w-px bg-[var(--color-border)] sm:left-[5.25rem]" />
        <ul className="space-y-0">
          {timeline.map((event, i) => (
            <motion.li
              key={event.id}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ delay: i * 0.03 }}
              className="group relative grid grid-cols-[4rem_1fr] gap-4 py-3.5 sm:grid-cols-[5rem_1fr]"
            >
              <span className="pt-0.5 text-right text-xs tabular-nums text-[var(--color-faint)]">
                {event.year}
              </span>
              <div className="relative pl-4">
                <span
                  className="absolute top-1.5 -left-[5px] h-2 w-2 rounded-full ring-4 ring-[var(--color-bg)]"
                  style={{ background: orgColor[event.org] }}
                  title={orgLabel[event.org]}
                />
                <p className="text-sm font-medium text-[var(--color-text)] transition group-hover:opacity-90">
                  {event.title}
                </p>
                <p className="mt-0.5 text-[13px] text-[var(--color-muted)]">{event.detail}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}
