import { lazy, Suspense, useEffect, useState } from "react";
import { nebulaById, neighborId } from "./catalog";
import { useObservatory } from "./store";
import { BottomDock } from "./ui/BottomDock";
import { CatalogDrawer } from "./ui/CatalogDrawer";
import { IntroOverlay } from "./ui/IntroOverlay";
import { TopBar } from "./ui/TopBar";

const NebulaScene = lazy(async () => {
  const mod = await import("./scene/NebulaScene");
  return { default: mod.NebulaScene };
});

export function Observatory() {
  const [ready, setReady] = useState(false);
  const nebulaId = useObservatory((s) => s.nebulaId);
  const favorites = useObservatory((s) => s.favorites);
  const introSeen = useObservatory((s) => s.introSeen);
  const autoRotate = useObservatory((s) => s.autoRotate);
  const catalogOpen = useObservatory((s) => s.catalogOpen);
  const setNebula = useObservatory((s) => s.setNebula);
  const toggleFavorite = useObservatory((s) => s.toggleFavorite);
  const dismissIntro = useObservatory((s) => s.dismissIntro);
  const setAutoRotate = useObservatory((s) => s.setAutoRotate);
  const setCatalogOpen = useObservatory((s) => s.setCatalogOpen);

  const nebula = nebulaById(nebulaId);

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") setNebula(neighborId(nebulaId, -1));
      if (e.key === "ArrowRight") setNebula(neighborId(nebulaId, 1));
      if (e.key === "Escape") setCatalogOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [nebulaId, setNebula, setCatalogOpen]);

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-bg text-fg">
      <div className="absolute inset-0">
        {ready ? (
          <Suspense fallback={<div className="h-full w-full bg-bg" />}>
            <NebulaScene nebula={nebula} autoRotate={autoRotate} />
          </Suspense>
        ) : (
          <div className="h-full w-full bg-bg" />
        )}
      </div>
      <div className="sky-vignette" aria-hidden />
      {introSeen ? (
        <>
          <TopBar
            catalogOpen={catalogOpen}
            autoRotate={autoRotate}
            favorited={favorites.includes(nebula.id)}
            onToggleCatalog={() => setCatalogOpen(!catalogOpen)}
            onToggleRotate={() => setAutoRotate(!autoRotate)}
            onToggleFavorite={() => toggleFavorite(nebula.id)}
          />
          <BottomDock
            nebula={nebula}
            onPrev={() => setNebula(neighborId(nebula.id, -1))}
            onNext={() => setNebula(neighborId(nebula.id, 1))}
          />
          <CatalogDrawer
            open={catalogOpen}
            activeId={nebula.id}
            favorites={favorites}
            onClose={() => setCatalogOpen(false)}
            onSelect={setNebula}
          />
        </>
      ) : (
        <IntroOverlay onEnter={dismissIntro} />
      )}
    </main>
  );
}
