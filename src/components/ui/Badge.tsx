import React from "react";
import type { OrderStatus } from "../../types";

type BadgeTone = "neutral" | "primary" | "success" | "warning" | "danger";

interface BadgeProps {
  tone?: BadgeTone;
  children: React.ReactNode;
  className?: string;
}

const toneClasses: Record<BadgeTone, string> = {
  neutral: "bg-background text-muted border border-border",
  primary: "bg-primary-soft text-primary border border-primary/15",
  success: "bg-primary-soft text-success border border-success/20",
  warning: "bg-[#FEF6E7] text-warning border border-warning/20",
  danger: "bg-[#FCEEEE] text-danger border border-danger/20",
};

export function Badge({
  tone = "neutral",
  children,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium leading-5 ${toneClasses[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  if (status === "Processing") {
    return (
      <Badge tone="warning">
        <span className="h-1.5 w-1.5 rounded-full bg-warning" aria-hidden="true" />
        Processing
      </Badge>
    );
  }
  if (status === "Ready for Pickup") {
    return (
      <Badge tone="primary">
        <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
        Ready for Pickup
      </Badge>
    );
  }
  return (
    <Badge tone="success">
      <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
      Completed
    </Badge>
  );
}
