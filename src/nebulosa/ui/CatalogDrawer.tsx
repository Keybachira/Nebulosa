import { Heart, X } from "lucide-react";
import { NEBULAE } from "../catalog";
import { cn } from "../cn";
import { IconButton } from "./IconButton";

type Props = {
  open: boolean;
  activeId: string;
  favorites: string[];
  onClose: () => void;
  onSelect: (id: string) => void;
};

export function CatalogDrawer({ open, activeId, favorites, onClose, onSelect }: Props) {
  return (
    <>
      {open ? (
        <button
          type="button"
          aria-label="Fechar painel"
          onClick={onClose}
          className="absolute inset-0 z-30 bg-bg/40 transition-opacity duration-(--motion-fast) ease-(--ease-out)"
        />
      ) : null}
      <aside
        id="catalogo"
        aria-hidden={!open}
        className={cn(
          "absolute z-40 flex flex-col border-border bg-surface/95",
          "max-md:inset-x-0 max-md:bottom-0 max-md:max-h-[72vh] max-md:rounded-t-2xl max-md:border-t",
          "md:inset-y-0 md:left-0 md:w-[20.5rem] md:rounded-none md:border-r",
          "transition-[transform,opacity] duration-(--motion-slow) ease-(--ease-smooth-out)",
          open
            ? "translate-y-0 opacity-100 md:translate-x-0"
            : "pointer-events-none translate-y-4 opacity-0 max-md:translate-y-6 md:translate-x-[-1.25rem] md:translate-y-0",
        )}
      >
        <div className="flex items-center justify-between gap-3 px-5 py-4">
          <div>
            <p className="text-xs font-medium tracking-widest text-subtle uppercase">
              Catálogo
            </p>
            <h2 className="font-display text-2xl font-medium tracking-[-0.03em] text-fg">
              Oito céus
            </h2>
          </div>
          <IconButton label="Fechar" onClick={onClose}>
            <X className="size-4" strokeWidth={1.75} />
          </IconButton>
        </div>
        <ul className="min-h-0 flex-1 overflow-y-auto px-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
          {NEBULAE.map((n) => {
            const active = n.id === activeId;
            const fav = favorites.includes(n.id);
            return (
              <li key={n.id} className="pb-1">
                <button
                  type="button"
                  onClick={() => onSelect(n.id)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left",
                    "transition-[background-color,transform] duration-(--motion-quick) ease-(--ease-out)",
                    "active:scale-[0.99]",
                    active ? "bg-elevated" : "hover:bg-elevated/60",
                  )}
                >
                  <span
                    className="mt-1 size-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: n.palette.inner }}
                    aria-hidden
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="font-medium text-fg">{n.name}</span>
                      {fav ? (
                        <Heart className="size-3 text-accent" fill="currentColor" />
                      ) : null}
                    </span>
                    <span className="mt-0.5 block font-mono text-xs text-subtle">
                      {n.designation}
                      <span className="text-border-strong"> · </span>
                      {n.constellation}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>
    </>
  );
}
