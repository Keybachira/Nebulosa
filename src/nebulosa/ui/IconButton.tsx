import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../cn";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  active?: boolean;
  children: ReactNode;
};

export function IconButton({ label, active, className, children, ...props }: Props) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex size-11 items-center justify-center rounded-lg",
        "border border-border bg-surface/80 text-fg",
        "transition-[transform,background-color,border-color,color] duration-(--motion-quick) ease-(--ease-out)",
        "hover:border-border-strong hover:bg-elevated",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60",
        "active:not-disabled:scale-[0.96]",
        "disabled:opacity-40",
        active && "border-border-strong bg-elevated text-accent",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
