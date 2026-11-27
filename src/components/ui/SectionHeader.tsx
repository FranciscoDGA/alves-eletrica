import React from "react";

interface SectionHeaderProps {
  kicker: string;
  title: string;
  description?: string;
  theme?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  kicker,
  title,
  description,
  theme = "light",
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const isDark = theme === "dark";
  const isCentered = align === "center";

  return (
    <div
      className={`${isCentered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      <div
        className={`inline-flex items-center gap-2.5 ${
          isCentered ? "justify-center" : ""
        }`}
      >
        <span className="h-0.5 w-7 bg-accent" aria-hidden="true" />
        <span
          className={`font-mono text-xs font-semibold uppercase tracking-[0.18em] ${
            isDark ? "text-accent" : "text-navy"
          }`}
        >
          {kicker}
        </span>
      </div>

      <h2
        className={`mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl ${
          isDark ? "text-white" : "text-navy-dark"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? "text-slate-300" : "text-ink-muted"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
