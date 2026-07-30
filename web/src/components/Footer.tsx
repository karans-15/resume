import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="mt-4 border-t border-[var(--color-border)] pt-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[var(--color-faint)]">
          {profile.name} · Updated {profile.lastUpdated}
        </p>
        <a
          href={profile.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-[var(--color-faint)] transition hover:text-[var(--color-accent)]"
        >
          GitHub →
        </a>
      </div>
    </footer>
  );
}
