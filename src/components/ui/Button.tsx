import React from "react";
import { Loader2 } from "lucide-react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "md" | "sm";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-hover active:scale-[0.99] disabled:bg-border disabled:text-muted disabled:hover:bg-border",
  secondary:
    "bg-surface text-ink border border-border hover:bg-background active:scale-[0.99] disabled:text-muted disabled:bg-background",
  ghost:
    "bg-transparent text-ink hover:bg-primary-soft/70 hover:text-primary active:scale-[0.99] disabled:text-muted",
  danger:
    "bg-danger text-white hover:opacity-90 active:scale-[0.99] disabled:opacity-50",
};

const sizeClasses: Record<ButtonSize, string> = {
  md: "min-h-[44px] px-5 py-2.5 text-sm font-medium rounded-control",
  sm: "min-h-[36px] px-3.5 py-1.5 text-xs font-medium rounded-[10px]",
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  disabled,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 transition-all duration-150 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...rest}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
