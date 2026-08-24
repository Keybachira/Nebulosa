import { create } from "zustand";
import { persist } from "zustand/middleware";
import { NEBULAE } from "./catalog";

type ObservatoryState = {
  nebulaId: string;
  favorites: string[];
  introSeen: boolean;
  autoRotate: boolean;
  catalogOpen: boolean;
  setNebula: (id: string) => void;
  toggleFavorite: (id: string) => void;
  dismissIntro: () => void;
  setAutoRotate: (value: boolean) => void;
  setCatalogOpen: (value: boolean) => void;
};

export const useObservatory = create<ObservatoryState>()(
  persist(
    (set, get) => ({
      nebulaId: NEBULAE[0].id,
      favorites: [],
      introSeen: false,
      autoRotate: true,
      catalogOpen: false,
      setNebula: (id) => set({ nebulaId: id, catalogOpen: false }),
      toggleFavorite: (id) => {
        const current = get().favorites;
        set({
          favorites: current.includes(id)
            ? current.filter((x) => x !== id)
            : [...current, id],
        });
      },
      dismissIntro: () => set({ introSeen: true }),
      setAutoRotate: (value) => set({ autoRotate: value }),
      setCatalogOpen: (value) => set({ catalogOpen: value }),
    }),
    {
      name: "nebulosa-v1",
      partialize: (s) => ({
        nebulaId: s.nebulaId,
        favorites: s.favorites,
        introSeen: s.introSeen,
        autoRotate: s.autoRotate,
      }),
    },
  ),
);
