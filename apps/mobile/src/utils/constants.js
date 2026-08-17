import { Platform } from 'react-native';
import Constants from 'expo-constants';

// Get LAN IP from Expo packager hostUri (e.g. 192.168.1.10:8081 -> 192.168.1.10)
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

const hostIp = getHostIp();

export const API_BASE_URL = __DEV__
  ? `http://${hostIp}:3000/api/v1`
  : 'https://nusantara-guide.vercel.app/api/v1';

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
];

export function formatRupiah(amount) {
  if (!amount && amount !== 0) return 'Bebas Tiket';
  return 'Rp ' + Number(amount).toLocaleString('id-ID');
}
