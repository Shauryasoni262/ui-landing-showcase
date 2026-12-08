"use client";

import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { CardVariant } from "@/types";

const variantStyles: Record<CardVariant, string> = {
  default: "bg-card border border-border shadow-sm",
  outlined: "bg-transparent border border-border",
  elevated: "bg-card border border-border shadow-lg",
};

export interface CardProps extends ComponentPropsWithoutRef<"div"> {
  variant?: CardVariant;
  header?: ReactNode;
  footer?: ReactNode;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ variant = "default", header, footer, className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-[var(--radius-lg)] text-card-foreground",
          variantStyles[variant],
          className
        )}
        {...props}
      >
        {header && (
          <div className="border-b border-border px-6 py-4 font-semibold">
            {header}
          </div>
        )}
        <div className="px-6 py-4">{children}</div>
        {footer && (
          <div className="border-t border-border px-6 py-4">{footer}</div>
        )}
      </div>
    );
  }
);

Card.displayName = "Card";
