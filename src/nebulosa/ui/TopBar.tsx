import { Heart, Library, RotateCw } from "lucide-react";
import { IconButton } from "./IconButton";

type Props = {
  catalogOpen: boolean;
  autoRotate: boolean;
  favorited: boolean;
  onToggleCatalog: () => void;
  onToggleRotate: () => void;
  onToggleFavorite: () => void;
};

export function TopBar({
  catalogOpen,
  autoRotate,
  favorited,
  onToggleCatalog,
  onToggleRotate,
  onToggleFavorite,
}: Props) {
  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-3 p-4 pt-[max(1rem,env(safe-area-inset-top))]">
      <div className="pointer-events-none">
        <p className="font-display text-xl font-medium tracking-[-0.03em] text-fg">
          Nebulosa
        </p>
        <p className="mt-0.5 text-xs font-medium tracking-widest text-subtle uppercase">
          Observatório
        </p>
      </div>
      <div className="pointer-events-auto flex items-center gap-2">
        <IconButton
          label="Catálogo"
          active={catalogOpen}
          aria-pressed={catalogOpen}
          onClick={onToggleCatalog}
        >
          <Library className="size-4" strokeWidth={1.75} />
        </IconButton>
        <IconButton
          label={autoRotate ? "Parar rotação" : "Rodar automaticamente"}
          active={autoRotate}
          aria-pressed={autoRotate}
          onClick={onToggleRotate}
        >
          <RotateCw className="size-4" strokeWidth={1.75} />
        </IconButton>
        <IconButton
          label={favorited ? "Remover das favoritas" : "Guardar nas favoritas"}
          active={favorited}
          aria-pressed={favorited}
          onClick={onToggleFavorite}
        >
          <Heart
            className="size-4"
            strokeWidth={1.75}
            fill={favorited ? "currentColor" : "none"}
          />
        </IconButton>
      </div>
    </header>
  );
}
