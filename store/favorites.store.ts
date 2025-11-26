import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FavoritesState {
  favorites: number[]; //
  toggleFavorite: (id: number) => void; //Array para guardas los ID de los posts
  isFavorite: (id: number) => boolean;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],
      toggleFavorite: (id) =>
        set((state) => {
          const isFav = state.favorites.includes(id);
          return {
            favorites: isFav
              ? state.favorites.filter((favId) => favId !== id) // Quitar
              : [...state.favorites, id], // Agregar
          };
        }),
      isFavorite: (id) => get().favorites.includes(id),
    }),
    { name: "favorites-storage" } // Nombre en localStorage
  )
);
