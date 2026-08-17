import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  User,
  Mail,
  Heart,
  Tag,
  MapPin,
  Settings,
  LogOut,
  Sparkles,
  LogIn,
} from 'lucide-react-native';
import Toast from 'react-native-toast-message';
import { useAuthStore } from '../store/useAuthStore';
import { PillarBadge } from '../components/PillarBadge';

export function ProfileScreen({ navigation }) {
  const { user, logout, favorites, isHydrated } = useAuthStore();

  const handleLogout = () => {
    Alert.alert(
      'Konfirmasi Keluar',
      'Apakah Anda yakin ingin keluar dari akun?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Keluar',
          style: 'destructive',
          onPress: async () => {
            await logout();
            Toast.show({
              type: 'info',
              text1: 'Berhasil Keluar',
              text2: 'Sesi akun Anda telah diakhiri.',
            });
            navigation.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            });
          },
        },
      ]
    );
  };

  if (!isHydrated) {
    return null;
  }

  if (!user) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
        <View style={styles.guestContainer}>
          <View style={styles.guestIconCircle}>
            <User size={36} color="#64748b" />
          </View>
          <Text style={styles.guestTitle}>Belum Masuk ke Akun</Text>
          <Text style={styles.guestSubtitle}>
            Masuk atau buat akun baru untuk menyimpan favorit dan menikmati rekomendasi personalisasi.
          </Text>
          <View style={styles.authButtonsRow}>
            <TouchableOpacity
              style={styles.loginButton}
              onPress={() => navigation.navigate('Login')}
            >
              <LogIn size={16} color="#ffffff" />
              <Text style={styles.loginButtonText}>Masuk</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.registerButton}
              onPress={() => navigation.navigate('Register')}
            >
              <Text style={styles.registerButtonText}>Daftar Akun</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  const preferredCats = user.preferences?.categories || [];
  const preferredRegs = user.preferences?.regions || [];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* User Profile Card */}
        <View style={styles.profileHeaderCard}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>
              {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </Text>
          </View>

          <View style={styles.profileInfo}>
            <View style={styles.badgeExplorer}>
              <Sparkles size={12} color="#15803d" />
              <Text style={styles.badgeExplorerText}>Nusantara Explorer</Text>
            </View>
            <Text style={styles.userName}>{user.name}</Text>
            <View style={styles.emailRow}>
              <Mail size={13} color="#64748b" />
              <Text style={styles.userEmail}>{user.email}</Text>
            </View>
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <TouchableOpacity
            style={styles.statCard}
            onPress={() => navigation.navigate('Favorites')}
          >
            <View style={[styles.statIconCircle, { backgroundColor: '#fff1f2' }]}>
              <Heart size={16} color="#e11d48" fill="#e11d48" />
            </View>
            <Text style={styles.statNumber}>{favorites.length}</Text>
            <Text style={styles.statLabel}>Favorit</Text>
          </TouchableOpacity>

          <View style={styles.statCard}>
            <View style={[styles.statIconCircle, { backgroundColor: '#f0fdf4' }]}>
              <Tag size={16} color="#15803d" />
            </View>
            <Text style={styles.statNumber}>{preferredCats.length || 4}</Text>
            <Text style={styles.statLabel}>Pilar Aktif</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIconCircle, { backgroundColor: '#f8fafc' }]}>
              <MapPin size={16} color="#475569" />
            </View>
            <Text style={styles.statNumber}>{preferredRegs.length || 5}</Text>
            <Text style={styles.statLabel}>Wilayah</Text>
          </View>
        </View>

        {/* Preferences Section */}
        <View style={styles.preferencesSection}>
          <View style={styles.prefSectionHeader}>
            <View>
              <Text style={styles.prefTitle}>Preferensi Feed Beranda</Text>
              <Text style={styles.prefSubtitle}>
                Kategori & pulau yang diprioritaskan untuk rekomendasi Anda.
              </Text>
            </View>
            <TouchableOpacity
              style={styles.editPrefButton}
              onPress={() => navigation.navigate('Onboarding')}
            >
              <Settings size={14} color="#0f172a" />
              <Text style={styles.editPrefButtonText}>Ubah</Text>
            </TouchableOpacity>
          </View>

          {/* Categories */}
          <View style={styles.chipGroup}>
            <Text style={styles.chipGroupLabel}>Kategori Minat:</Text>
            <View style={styles.chipsRow}>
              {preferredCats.length === 0 ? (
                <Text style={styles.defaultChipText}>Semua kategori aktif</Text>
              ) : (
                preferredCats.map((cat) => (
                  <PillarBadge key={cat} category={cat} size="small" />
                ))
              )}
            </View>
          </View>

          {/* Regions */}
          <View style={styles.chipGroup}>
            <Text style={styles.chipGroupLabel}>Wilayah Pilihan:</Text>
            <View style={styles.chipsRow}>
              {preferredRegs.length === 0 ? (
                <Text style={styles.defaultChipText}>Semua kepulauan Indonesia aktif</Text>
              ) : (
                preferredRegs.map((reg) => (
                  <View key={reg} style={styles.regionChip}>
                    <Text style={styles.regionChipText}>📍 {reg}</Text>
                  </View>
                ))
              )}
            </View>
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <LogOut size={16} color="#e11d48" />
          <Text style={styles.logoutButtonText}>Keluar dari Akun</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 36,
  },
  guestContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  guestIconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  guestTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 6,
  },
  guestSubtitle: {
    fontSize: 13,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  authButtonsRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  loginButton: {
    flex: 1,
    backgroundColor: '#0f172a',
    paddingVertical: 12,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  loginButtonText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
  },
  registerButton: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  registerButtonText: {
    color: '#0f172a',
    fontSize: 13,
    fontWeight: '700',
  },
  profileHeaderCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    marginBottom: 14,
  },
  avatarCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '800',
  },
  profileInfo: {
    flex: 1,
  },
  badgeExplorer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#f0fdf4',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
    alignSelf: 'flex-start',
    marginBottom: 4,
    borderWidth: 1,
    borderColor: '#bbf7d0',
  },
  badgeExplorerText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#166534',
  },
  userName: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f172a',
  },
  emailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  userEmail: {
    fontSize: 12,
    color: '#64748b',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  statIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f172a',
  },
  statLabel: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 2,
  },
  preferencesSection: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    marginBottom: 14,
  },
  prefSectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  prefTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  prefSubtitle: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 2,
    maxWidth: 200,
  },
  editPrefButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: '#f8fafc',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  editPrefButtonText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0f172a',
  },
  chipGroup: {
    marginBottom: 12,
  },
  chipGroupLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  defaultChipText: {
    fontSize: 12,
    color: '#64748b',
    fontStyle: 'italic',
  },
  regionChip: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  regionChipText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#334155',
  },
  logoutButton: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: '#fecdd3',
  },
  logoutButtonText: {
    color: '#e11d48',
    fontSize: 13,
    fontWeight: '700',
  },
});

export default ProfileScreen;
