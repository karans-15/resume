"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";

const sections = [
  { id: "impact", label: "Impact" },
  { id: "stories", label: "Stories" },
  { id: "timeline", label: "Path" },
  { id: "experience", label: "Roles" },
  { id: "projects", label: "Archives" },
];

export function Nav() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const offsets = sections.map((s) => {
        const el = document.getElementById(s.id);
        if (!el) return { id: s.id, top: Infinity };
        return { id: s.id, top: Math.abs(el.getBoundingClientRect().top - 100) };
      });
      offsets.sort((a, b) => a.top - b.top);
      setActive(offsets[0]?.id ?? "");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-[var(--color-border)] bg-[var(--color-bg)]/85 backdrop-blur-xl"
          : ""
      }`}
    >
      <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <a href="#" className="font-display text-lg font-medium text-[var(--color-text)]">
          {profile.name.split(" ")[0]}
          <span className="text-[var(--color-accent)]">.</span>
        </a>

        <div className="hidden items-center gap-5 md:flex">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`relative text-[13px] transition ${
                active === s.id
                  ? "text-[var(--color-text)]"
                  : "text-[var(--color-faint)] hover:text-[var(--color-muted)]"
              }`}
            >
              {s.label}
              {active === s.id && (
                <motion.span
                  layoutId="nav-dot"
                  className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[var(--color-accent)]"
                />
              )}
            </a>
          ))}
        </div>

        <a
          href="/resume.pdf"
          download
          className="text-[13px] text-[var(--color-accent)] hover:opacity-80"
        >
          Resume
        </a>
      </nav>
    </header>
  );
}
