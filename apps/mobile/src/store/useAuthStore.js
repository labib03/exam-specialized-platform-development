import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiService } from '../services/api';

export const useAuthStore = create((set, get) => ({
  user: null,
  token: null,
  favorites: [],
  isHydrated: false,

  initializeAuth: async () => {
    try {
      const [token, userJson, favsJson] = await Promise.all([
        AsyncStorage.getItem('auth_token'),
        AsyncStorage.getItem('auth_user'),
        AsyncStorage.getItem('auth_favorites'),
      ]);

      const user = userJson ? JSON.parse(userJson) : null;
      const favorites = favsJson ? JSON.parse(favsJson) : [];

      set({
        token: token || null,
        user: user || null,
        favorites: Array.isArray(favorites) ? favorites : [],
        isHydrated: true,
      });

      // If user is logged in, optionally fetch latest favorites from backend
      if (token) {
        try {
          const res = await apiService.getFavorites();
          if (res.success && Array.isArray(res.data)) {
            const serverFavIds = res.data.map((d) => (typeof d === 'string' ? d : d._id));
            set({ favorites: serverFavIds });
            await AsyncStorage.setItem('auth_favorites', JSON.stringify(serverFavIds));
          }
        } catch (e) {
          // Keep local favorites fallback
        }
      }
    } catch (error) {
      console.warn('Failed to initialize auth store:', error);
      set({ isHydrated: true });
    }
  },

  login: async (user, token, favorites = []) => {
    try {
      const favIds = Array.isArray(favorites)
        ? favorites.map((f) => (typeof f === 'string' ? f : f._id))
        : [];

      await Promise.all([
        AsyncStorage.setItem('auth_token', token),
        AsyncStorage.setItem('auth_user', JSON.stringify(user)),
        AsyncStorage.setItem('auth_favorites', JSON.stringify(favIds)),
      ]);

      set({ user, token, favorites: favIds });
    } catch (error) {
      console.error('Error persisting login session:', error);
    }
  },

  logout: async () => {
    try {
      await Promise.all([
        AsyncStorage.removeItem('auth_token'),
        AsyncStorage.removeItem('auth_user'),
        AsyncStorage.removeItem('auth_favorites'),
      ]);
      set({ user: null, token: null, favorites: [] });
    } catch (error) {
      console.error('Error clearing auth session:', error);
    }
  },

  isFavorite: (destinationId) => {
    return get().favorites.includes(destinationId);
  },

  toggleFavorite: async (destinationId) => {
    const currentFavs = get().favorites;
    const isCurrentlyFav = currentFavs.includes(destinationId);
    const updatedFavs = isCurrentlyFav
      ? currentFavs.filter((id) => id !== destinationId)
      : [...currentFavs, destinationId];

    // Optimistic Update
    set({ favorites: updatedFavs });
    await AsyncStorage.setItem('auth_favorites', JSON.stringify(updatedFavs));

    try {
      if (get().token) {
        await apiService.toggleFavorite(destinationId);
      }
      return { success: true, isFavorite: !isCurrentlyFav };
    } catch (error) {
      console.warn('Failed to sync favorite with backend, keeping local state:', error);
      return { success: true, isFavorite: !isCurrentlyFav };
    }
  },

  updatePreferences: async (preferences) => {
    const currentUser = get().user;
    if (currentUser) {
      const updatedUser = { ...currentUser, preferences };
      set({ user: updatedUser });
      await AsyncStorage.setItem('auth_user', JSON.stringify(updatedUser));
    }
  },
}));

export default useAuthStore;
