import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Nebula } from "../types";
import { IconButton } from "./IconButton";

type Props = {
  nebula: Nebula;
  onPrev: () => void;
  onNext: () => void;
};

export function BottomDock({ nebula, onPrev, onNext }: Props) {
  return (
    <footer className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
      <div className="pointer-events-auto mx-auto flex max-w-2xl items-end gap-3">
        <IconButton label="Nebulosa anterior" onClick={onPrev} className="shrink-0">
          <ChevronLeft className="size-4" strokeWidth={1.75} />
        </IconButton>
        <div className="min-w-0 flex-1 rounded-2xl border border-border bg-surface/85 px-4 py-3">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-display text-2xl font-medium tracking-[-0.03em] text-fg text-balance">
              {nebula.name}
            </h2>
            <p className="shrink-0 font-mono text-xs text-subtle tabular-nums">
              {nebula.designation}
            </p>
          </div>
          <p className="mt-1 text-xs font-medium tracking-wide text-muted">
            {nebula.constellation}
            <span className="text-border-strong"> · </span>
            {nebula.distance}
            <span className="text-border-strong"> · </span>
            {nebula.discovered}
          </p>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted text-pretty sm:line-clamp-3">
            {nebula.summary}
          </p>
        </div>
        <IconButton label="Nebulosa seguinte" onClick={onNext} className="shrink-0">
          <ChevronRight className="size-4" strokeWidth={1.75} />
        </IconButton>
      </div>
    </footer>
  );
}
