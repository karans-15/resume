"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";

const fade = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.07 * i, duration: 0.5, ease: "easeOut" as const },
  }),
};

export function Hero() {
  return (
    <section className="relative mx-auto flex min-h-[85svh] max-w-4xl flex-col justify-center px-6 pt-28 pb-16">
      <div className="pointer-events-none absolute top-24 right-8 h-48 w-48 rounded-full bg-[var(--color-accent)]/5 blur-3xl" />
      <div className="pointer-events-none absolute bottom-20 left-4 h-40 w-40 rounded-full bg-[var(--color-accent-2)]/5 blur-3xl" />

      <motion.div
        custom={0}
        variants={fade}
        initial="hidden"
        animate="show"
        className="mb-8"
      >
        <div className="relative h-28 w-28 overflow-hidden rounded-full ring-2 ring-[var(--color-accent)]/40 ring-offset-4 ring-offset-[var(--color-bg)] sm:h-32 sm:w-32">
          <Image
            src={profile.avatar}
            alt={profile.name}
            fill
            priority
            sizes="128px"
            className="object-cover object-[center_20%]"
          />
        </div>
      </motion.div>

      <motion.p
        custom={1}
        variants={fade}
        initial="hidden"
        animate="show"
        className="text-[13px] tracking-[0.16em] text-[var(--color-accent)] uppercase"
      >
        {profile.tagline}
      </motion.p>

      <motion.h1
        custom={2}
        variants={fade}
        initial="hidden"
        animate="show"
        className="font-display mt-4 text-[clamp(2.8rem,9vw,4.75rem)] leading-[1.02] font-medium tracking-tight"
      >
        {profile.name.split(" ")[0]}
        <span className="text-[var(--color-accent)]">.</span>
        <br />
        <span className="text-[var(--color-muted)]">{profile.name.split(" ")[1]}</span>
      </motion.h1>

      <motion.p
        custom={3}
        variants={fade}
        initial="hidden"
        animate="show"
        className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-muted)] sm:text-lg"
      >
        {profile.bio}
      </motion.p>

      <motion.div
        custom={4}
        variants={fade}
        initial="hidden"
        animate="show"
        className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3"
      >
        <a
          href="#stories"
          className="inline-flex bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-bg)] transition hover:brightness-110"
        >
          Explore stories
        </a>
        <a
          href="/resume.pdf"
          download
          className="text-sm text-[var(--color-faint)] transition hover:text-[var(--color-text)]"
        >
          Download resume
        </a>
        {profile.links.map((link) => {
          const external = link.href.startsWith("http");
          return (
            <a
              key={link.label}
              href={link.href}
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="text-sm text-[var(--color-faint)] transition hover:text-[var(--color-text)]"
            >
              {link.label}
            </a>
          );
        })}
      </motion.div>

      <motion.div
        custom={5}
        variants={fade}
        initial="hidden"
        animate="show"
        className="mt-14 flex flex-wrap gap-6 text-xs text-[var(--color-faint)]"
      >
        <span>
          <span className="text-[var(--color-accent)]">10</span> stories
        </span>
        <span>
          <span className="text-[var(--color-accent-2)]">2018→now</span> timeline
        </span>
        <span>Atlassian · Uber · BITS Pilani, Goa</span>
      </motion.div>
    </section>
  );
}
