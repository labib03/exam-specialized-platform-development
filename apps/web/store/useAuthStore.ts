import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  preferences: {
    categories: string[];
    regions: string[];
  };
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  favorites: string[];
  isHydrated: boolean;

  // Actions
  login: (user: AuthUser, token: string, favorites?: string[]) => void;
  logout: () => void;
  setFavorites: (favorites: string[]) => void;
  toggleFavorite: (destinationId: string) => Promise<{ isFavorite: boolean; success: boolean }>;
  isFavorite: (destinationId: string) => boolean;
  updatePreferences: (preferences: AuthUser['preferences']) => void;
  setHydrated: (state: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      favorites: [],
      isHydrated: false,

      login: (user, token, favorites = []) => {
        set({
          user,
          token,
          favorites: Array.isArray(favorites) ? favorites.map((f) => (typeof f === 'string' ? f : (f as { _id?: string })._id || '')) : [],
        });
      },

      logout: () => {
        set({ user: null, token: null, favorites: [] });
        // Clear token cookie
        if (typeof document !== 'undefined') {
          document.cookie = 'token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
        }
      },

      setFavorites: (favorites) => {
        set({ favorites });
      },

      isFavorite: (destinationId) => {
        return get().favorites.includes(destinationId);
      },

      toggleFavorite: async (destinationId) => {
        const state = get();
        const currentFavorites = state.favorites;
        const isCurrentlyFav = currentFavorites.includes(destinationId);

        // 1. Optimistic Update
        const nextFavorites = isCurrentlyFav
          ? currentFavorites.filter((id) => id !== destinationId)
          : [...currentFavorites, destinationId];

        set({ favorites: nextFavorites });

        // 2. Sync to Server if user is logged in
        if (!state.token) {
          // Jika belum login, simpan lokal saja
          return { isFavorite: !isCurrentlyFav, success: true };
        }

        try {
          const res = await fetch('/api/v1/favorites/toggle', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${state.token}`,
            },
            body: JSON.stringify({ destinationId }),
          });

          const data = await res.json();
          if (!res.ok || !data.success) {
            // Rollback jika server error
            set({ favorites: currentFavorites });
            return { isFavorite: isCurrentlyFav, success: false };
          }

          return { isFavorite: data.data.isFavorite, success: true };
        } catch {
          // Rollback on network error
          set({ favorites: currentFavorites });
          return { isFavorite: isCurrentlyFav, success: false };
        }
      },

      updatePreferences: (preferences) => {
        const currentUser = get().user;
        if (currentUser) {
          set({ user: { ...currentUser, preferences } });
        }
      },

      setHydrated: (state) => {
        set({ isHydrated: state });
      },
    }),
    {
      name: 'travel-auth-store',
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    }
  )
);
