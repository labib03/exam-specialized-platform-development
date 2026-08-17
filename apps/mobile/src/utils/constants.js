import { Platform } from 'react-native';
import Constants from 'expo-constants';

// Production Vercel API Endpoint
export const PRODUCTION_API_URL = 'https://nusantara-guide.vercel.app/api/v1';

// Get LAN IP fallback if needed for local testing
const getHostIp = () => {
  const hostUri =
    Constants.expoConfig?.hostUri ||
    Constants.manifest2?.extra?.expoGo?.debuggerHost ||
    Constants.manifest?.debuggerHost;

  if (hostUri) {
    return hostUri.split(':')[0];
  }
  return Platform.OS === 'android' ? '10.0.2.2' : 'localhost';
};

// Set default API base URL to production Vercel deployment
export const API_BASE_URL = PRODUCTION_API_URL;

export const PILLAR_COLORS = {
  Wisata: {
    primary: '#15803d',
    bg: '#f0fdf4',
    border: '#bbf7d0',
    text: '#166534',
    dot: '#16a34a',
  },
  Kuliner: {
    primary: '#b45309',
    bg: '#fffbeb',
    border: '#fde68a',
    text: '#92400e',
    dot: '#d97706',
  },
  Penginapan: {
    primary: '#334155',
    bg: '#f8fafc',
    border: '#e2e8f0',
    text: '#1e293b',
    dot: '#475569',
  },
  Budaya: {
    primary: '#be123c',
    bg: '#fff1f2',
    border: '#fecdd3',
    text: '#9f1239',
    dot: '#e11d48',
  },
};

export const CATEGORIES = ['Semua', 'Wisata', 'Kuliner', 'Penginapan', 'Budaya'];

export const REGIONS = [
  'Semua Wilayah',
  'Bali',
  'Yogyakarta',
  'Sulawesi Selatan',
  'Sumatera Barat',
  'Nusa Tenggara Timur',
  'Jawa Tengah',
  'Jawa Timur',
  'Jawa Barat',
  'Sumatera Utara',
  'Sumatera Selatan',
  'Aceh',
  'Kalimantan Barat',
  'Kalimantan Tengah',
  'Kalimantan Selatan',
  'Kalimantan Timur',
  'Sulawesi Utara',
  'Sulawesi Tenggara',
  'Maluku',
  'Papua',
  'Papua Barat Daya',
];

export function formatRupiah(amount) {
  if (!amount && amount !== 0) return 'Bebas Tiket';
  return 'Rp ' + Number(amount).toLocaleString('id-ID');
}
