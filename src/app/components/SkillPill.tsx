interface SkillPillProps {
  label: string;
}

export default function SkillPill({ label }: SkillPillProps) {
  return (
    <span className="rounded-full border border-[var(--color-card-border)] bg-transparent px-3 py-1 text-xs sm:px-4 sm:py-1.5 sm:text-sm text-[var(--color-muted)] transition-colors duration-200 hover:border-[var(--color-accent)] hover:text-[var(--color-accent-light)]">
      {label}
    </span>
  );
}
