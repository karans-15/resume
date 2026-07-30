import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function Section({ id, title, subtitle, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="mb-7">
        <h2 className="font-display text-2xl font-medium tracking-tight text-[var(--color-text)]">
          {title}
        </h2>
        {subtitle && <p className="mt-1.5 text-sm text-[var(--color-faint)]">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}
