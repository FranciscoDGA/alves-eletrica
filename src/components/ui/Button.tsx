import React from "react";
import Link from "next/link";

type ButtonVariant = "primary" | "outline-light" | "outline-dark" | "navy";
type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-navy-dark hover:bg-accent-hover shadow-sm hover:shadow-md border border-transparent font-semibold",
  "outline-light":
    "bg-white/5 text-white border border-white/25 hover:bg-white/12 hover:border-white/45 font-medium backdrop-blur-xs",
  "outline-dark":
    "bg-transparent text-navy border border-navy/25 hover:border-navy hover:bg-navy/5 font-semibold",
  navy:
    "bg-navy text-white hover:bg-navy-dark shadow-sm border border-transparent font-semibold",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm gap-2",
  md: "px-5 py-3 text-sm sm:text-base gap-2.5",
  lg: "px-6 py-3.5 text-base gap-2.5",
};

const baseClasses =
  "inline-flex items-center justify-center whitespace-nowrap rounded-md transition-all duration-200 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60 disabled:pointer-events-none cursor-pointer";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

interface ButtonLinkProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  external = false,
  className = "",
  onClick,
  children,
}: ButtonLinkProps) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={classes}>
      {children}
    </Link>
  );
}
