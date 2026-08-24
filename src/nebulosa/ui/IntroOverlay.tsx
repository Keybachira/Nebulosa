import { Telescope } from "lucide-react";

type Props = {
  onEnter: () => void;
};

export function IntroOverlay({ onEnter }: Props) {
  return (
    <div className="absolute inset-0 z-30 flex items-end justify-center bg-bg/55 px-5 pb-10 pt-24 sm:items-center sm:pb-0">
      <div className="w-full max-w-lg text-center">
        <p className="stagger-in text-xs font-medium tracking-widest text-muted uppercase">
          Observatório
        </p>
        <h1 className="stagger-in mt-3 font-display text-5xl font-medium tracking-[-0.04em] text-fg text-balance sm:text-6xl">
          Nebulosa
        </h1>
        <p className="stagger-in mx-auto mt-5 max-w-sm text-sm leading-relaxed text-muted text-pretty">
          Oito céus reais. Arraste para orbitar, escolha uma nuvem, fique o tempo que quiser.
        </p>
        <div className="stagger-in mt-8 flex justify-center">
          <button
            type="button"
            onClick={onEnter}
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-accent px-6 text-sm font-medium text-accent-fg transition-transform duration-(--motion-quick) ease-(--ease-out) active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
          >
            <Telescope className="size-4" strokeWidth={1.75} />
            Entrar no observatório
          </button>
        </div>
      </div>
    </div>
  );
}
