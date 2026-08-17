import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Check, ArrowRight } from 'lucide-react-native';
import Toast from 'react-native-toast-message';
import { useAuthStore } from '../store/useAuthStore';
import { apiService } from '../services/api';

const PILLARS = [
  {
    id: 'Wisata',
    title: 'Wisata Alam & Bahari',
    desc: 'Pantai eksotis, tebing karang, ngarai, dan cagar alam.',
  },
  {
    id: 'Kuliner',
    title: 'Kuliner Nusantara',
    desc: 'Rendang Minang, gudeg legendaris, dan olahan rempah khas.',
  },
  {
    id: 'Penginapan',
    title: 'Penginapan & Resort',
    desc: 'Luxury resort tepi tebing, vila privat, dan hotel etnik.',
  },
  {
    id: 'Budaya',
    title: 'Budaya & Sejarah',
    desc: 'Pura kuno, desa adat Toraja, keraton, dan upacara adat.',
  },
];

const REGIONS = [
  { id: 'Bali', name: 'Bali', subtitle: 'Uluwatu, Ubud, Jimbaran' },
  { id: 'Yogyakarta', name: 'DI Yogyakarta', subtitle: 'Keraton, Wijilan, Kaliurang' },
  { id: 'Sulawesi Selatan', name: 'Tana Toraja', subtitle: 'Kete Kesu, Rantepao' },
  { id: 'Sumatera Barat', name: 'Sumatera Barat', subtitle: 'Padang, Lembah Harau' },
  { id: 'Nusa Tenggara Timur', name: 'Labuan Bajo', subtitle: 'Komodo, Pulau Padar' },
];

export function OnboardingScreen({ navigation }) {
  const { user, token, updatePreferences } = useAuthStore();
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedRegions, setSelectedRegions] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user?.preferences) {
      if (user.preferences.categories?.length) {
        setSelectedCategories(user.preferences.categories);
      }
      if (user.preferences.regions?.length) {
        setSelectedRegions(user.preferences.regions);
      }
    }
  }, [user]);

  const toggleCategory = (id) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const toggleRegion = (id) => {
    setSelectedRegions((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const handleSave = async () => {
    if (selectedCategories.length === 0 && selectedRegions.length === 0) {
      Toast.show({
        type: 'info',
        text1: 'Pilih Minat Anda',
        text2: 'Pilih setidaknya 1 kategori atau wilayah favorit.',
      });
      return;
    }

    try {
      setSaving(true);
      const newPrefs = {
        categories: selectedCategories,
        regions: selectedRegions,
      };

      if (token) {
        await apiService.updatePreferences(newPrefs);
      }

      await updatePreferences(newPrefs);

      Toast.show({
        type: 'success',
        text1: 'Preferensi Disimpan',
        text2: 'Rekomendasi beranda telah diperbarui.',
      });

      navigation.reset({
        index: 0,
        routes: [{ name: 'MainTabs' }],
      });
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Gagal Menyimpan',
        text2: error.message || 'Preferensi tetap disimpan lokal.',
      });
      navigation.reset({
        index: 0,
        routes: [{ name: 'MainTabs' }],
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.stepLabel}>Personalisasi</Text>
          <Text style={styles.title}>Pilih Minat Eksplorasi</Text>
          <Text style={styles.subtitle}>
            Pilih kategori dan wilayah untuk menyusun feed beranda sesuai preferensi Anda.
          </Text>
        </View>

        {/* Categories Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>1. Kategori yang Disukai</Text>
          <View style={styles.cardsGrid}>
            {PILLARS.map((pillar) => {
              const isSelected = selectedCategories.includes(pillar.id);

              return (
                <TouchableOpacity
                  key={pillar.id}
                  activeOpacity={0.8}
                  onPress={() => toggleCategory(pillar.id)}
                  style={[
                    styles.pillarCard,
                    isSelected && styles.pillarCardSelected,
                  ]}
                >
                  <View style={styles.pillarCardHeader}>
                    <Text style={styles.pillarCardTitle}>{pillar.title}</Text>
                    <View
                      style={[
                        styles.checkCircle,
                        isSelected && styles.checkCircleSelected,
                      ]}
                    >
                      {isSelected && <Check size={12} color="#ffffff" strokeWidth={3} />}
                    </View>
                  </View>
                  <Text style={styles.pillarCardDesc}>{pillar.desc}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Regions Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>2. Wilayah Destinasi</Text>
          <View style={styles.regionsGrid}>
            {REGIONS.map((region) => {
              const isSelected = selectedRegions.includes(region.id);

              return (
                <TouchableOpacity
                  key={region.id}
                  activeOpacity={0.8}
                  onPress={() => toggleRegion(region.id)}
                  style={[
                    styles.regionCard,
                    isSelected && styles.regionCardSelected,
                  ]}
                >
                  <View style={styles.regionCardContent}>
                    <Text style={styles.regionName}>{region.name}</Text>
                    <Text style={styles.regionSub}>{region.subtitle}</Text>
                  </View>
                  {isSelected && (
                    <View style={styles.regionCheckBadge}>
                      <Check size={10} color="#ffffff" strokeWidth={3} />
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Action Button */}
        <View style={styles.footerRow}>
          <TouchableOpacity
            style={styles.skipButton}
            onPress={() =>
              navigation.reset({
                index: 0,
                routes: [{ name: 'MainTabs' }],
              })
            }
          >
            <Text style={styles.skipButtonText}>Lewati</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSave}
            disabled={saving}
          >
            {saving ? (
              <ActivityIndicator size="small" color="#ffffff" />
            ) : (
              <>
                <Text style={styles.saveButtonText}>Simpan & Jelajahi</Text>
                <ArrowRight size={14} color="#ffffff" />
              </>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
  },
  stepLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#15803d',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: '#64748b',
    lineHeight: 18,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 12,
  },
  cardsGrid: {
    gap: 10,
  },
  pillarCard: {
    backgroundColor: '#f8fafc',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1.5,
    borderColor: '#e2e8f0',
  },
  pillarCardSelected: {
    backgroundColor: '#ffffff',
    borderColor: '#0f172a',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  pillarCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  pillarCardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
  },
  pillarCardDesc: {
    fontSize: 12,
    color: '#64748b',
    lineHeight: 16,
  },
  checkCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#cbd5e1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkCircleSelected: {
    backgroundColor: '#0f172a',
    borderColor: '#0f172a',
  },
  regionsGrid: {
    gap: 8,
  },
  regionCard: {
    backgroundColor: '#f8fafc',
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  regionCardSelected: {
    backgroundColor: '#ffffff',
    borderColor: '#0f172a',
  },
  regionCardContent: {
    flex: 1,
  },
  regionName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
  },
  regionSub: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 1,
  },
  regionCheckBadge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  skipButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  skipButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748b',
  },
  saveButton: {
    backgroundColor: '#0f172a',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
  },
});

export default OnboardingScreen;
