import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '../utils/constants';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request Interceptor: Inject Bearer token from AsyncStorage
apiClient.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('auth_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.warn('Error reading auth_token from AsyncStorage:', error);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Format standard envelope
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const customError = {
      message: error.response?.data?.error?.message || error.message || 'Terjadi kesalahan jaringan.',
      status: error.response?.status || 500,
      details: error.response?.data?.error?.details || null,
    };
    return Promise.reject(customError);
  }
);

export const apiService = {
  // Auth
  login: (email, password) => apiClient.post('/auth/login', { email, password }),
  register: (data) => apiClient.post('/auth/register', data),

  // Destinations
  getDestinations: (params) => apiClient.get('/destinations', { params }),
  getDestinationDetail: (id) => apiClient.get(`/destinations/${id}`),
  getNearbyDestinations: (params) => apiClient.get('/destinations/nearby', { params }),
  getRecommendations: (params) => apiClient.get('/destinations/recommendations', { params }),

  // Favorites
  getFavorites: () => apiClient.get('/favorites'),
  toggleFavorite: (destinationId) => apiClient.post('/favorites/toggle', { destinationId }),

  // User Preferences
  getPreferences: () => apiClient.get('/user/preferences'),
  updatePreferences: (preferences) => apiClient.put('/user/preferences', preferences),
};

export default apiService;
