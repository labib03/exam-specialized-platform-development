import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  TextInput,
  TouchableOpacity,
  RefreshControl,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Compass, Sparkles, Search, X } from 'lucide-react-native';
import { apiService } from '../services/api';
import { useAuthStore } from '../store/useAuthStore';
import { DestinationCard } from '../components/DestinationCard';
import { CATEGORIES } from '../utils/constants';

export function HomeScreen({ navigation }) {
  const { user } = useAuthStore();
  const [recommendations, setRecommendations] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [recRes, destRes] = await Promise.all([
        apiService.getRecommendations({ limit: 6 }).catch(() => ({ success: false })),
        apiService.getDestinations({ limit: 50 }).catch(() => ({ success: false })),
      ]);

      if (recRes.success && Array.isArray(recRes.data)) {
        setRecommendations(recRes.data);
      }
      if (destRes.success && Array.isArray(destRes.data)) {
        setDestinations(destRes.data);
      }
    } catch (error) {
      console.warn('Error loading home data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const isSearching = searchQuery.trim().length > 0;

  // Filter destinations by Category + Search Query
  const filteredDestinations = useMemo(() => {
    return destinations.filter((dest) => {
      const matchesCategory =
        selectedCategory === 'Semua' || dest.category === selectedCategory;

      if (!matchesCategory) return false;

      if (!isSearching) return true;

      const query = searchQuery.toLowerCase().trim();
      const matchTitle = dest.title?.toLowerCase().includes(query);
      const matchCity = dest.city?.toLowerCase().includes(query);
      const matchRegion = dest.region?.toLowerCase().includes(query);
      const matchSubCat = dest.subCategory?.toLowerCase().includes(query);

      return matchTitle || matchCity || matchRegion || matchSubCat;
    });
  }, [destinations, selectedCategory, searchQuery, isSearching]);

  // ListHeaderComponent for Scrollable Carousel & Category Tabs
  const renderListHeader = () => (
    <View style={styles.listHeaderWrapper}>
      {/* Recommendations Carousel Section (shown when not searching) */}
      {!isSearching && recommendations.length > 0 && (
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Sparkles size={16} color="#15803d" />
              <Text style={styles.sectionTitle}>Rekomendasi Spesial</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('ExploreMap')}>
              <Text style={styles.seeAllText}>Buka Peta</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.carouselContainer}
          >
            {recommendations.map((item) => (
              <DestinationCard
                key={item._id}
                destination={item}
                layout="horizontal"
                onPress={() => navigation.navigate('Detail', { id: item._id, slug: item.slug })}
              />
            ))}
          </ScrollView>
        </View>
      )}

      {/* 4-Pillar Category Filter Tabs */}
      <View style={styles.sectionContainer}>
        <View style={styles.categoryHeaderRow}>
          <Text style={styles.sectionTitlePlain}>
            {isSearching
              ? `Hasil Pencarian (${filteredDestinations.length})`
              : 'Telusuri Kategori'}
          </Text>
          {isSearching && (
            <TouchableOpacity
              onPress={() => {
                setSearchQuery('');
                setSelectedCategory('Semua');
              }}
            >
              <Text style={styles.resetFilterText}>Reset Filter</Text>
            </TouchableOpacity>
          )}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryChipsContainer}
        >
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                activeOpacity={0.8}
                onPress={() => setSelectedCategory(cat)}
                style={[
                  styles.categoryChip,
                  isSelected && styles.categoryChipSelected,
                ]}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    isSelected && styles.categoryChipTextSelected,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );

  const renderEmptyList = () => {
    if (loading) return null;

    return (
      <View style={styles.emptyContainer}>
        <View style={styles.emptyIconCircle}>
          <Search size={28} color="#94a3b8" />
        </View>
        <Text style={styles.emptyTitle}>Destinasi Tidak Ditemukan</Text>
        <Text style={styles.emptySubtitle}>
          {isSearching
            ? `Tidak ada hasil yang cocok dengan "${searchQuery}".`
            : 'Belum ada destinasi untuk kategori ini.'}
        </Text>
        {(isSearching || selectedCategory !== 'Semua') && (
          <TouchableOpacity
            style={styles.resetButton}
            onPress={() => {
              setSearchQuery('');
              setSelectedCategory('Semua');
            }}
          >
            <Text style={styles.resetButtonText}>Tampilkan Semua Destinasi</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* Persistent Fixed Header & Search Bar (Outside FlatList to prevent keyboard blur) */}
      <View style={styles.persistentHeader}>
        {/* Top Greeting & Map Button */}
        <View style={styles.greetingRow}>
          <View>
            <Text style={styles.subGreeting}>Eksplorasi Nusantara</Text>
            <Text style={styles.mainGreeting}>
              {user?.name ? `Halo, ${user.name}` : 'Selamat Datang'}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.mapIconButton}
            onPress={() => navigation.navigate('ExploreMap')}
            activeOpacity={0.8}
          >
            <Compass size={20} color="#0f172a" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchBarWrapper}>
          <View style={styles.searchBar}>
            <Search size={18} color="#64748b" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Cari destinasi, kota, atau wilayah..."
              placeholderTextColor="#94a3b8"
              value={searchQuery}
              onChangeText={setSearchQuery}
              returnKeyType="search"
              autoCorrect={false}
              autoCapitalize="none"
              clearButtonMode="never"
            />
            {isSearching && (
              <TouchableOpacity
                onPress={() => setSearchQuery('')}
                style={styles.clearSearchButton}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <X size={16} color="#64748b" />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>

      {/* Destination FlatList */}
      <FlatList
        data={filteredDestinations}
        keyExtractor={(item) => item._id}
        ListHeaderComponent={renderListHeader}
        ListEmptyComponent={renderEmptyList}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <DestinationCard
              destination={item}
              layout="vertical"
              onPress={() => navigation.navigate('Detail', { id: item._id, slug: item.slug })}
            />
          </View>
        )}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#15803d']} />
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  persistentHeader: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 6,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f8fafc',
    zIndex: 10,
  },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  subGreeting: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  mainGreeting: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0f172a',
    marginTop: 2,
  },
  mapIconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBarWrapper: {
    marginBottom: 8,
  },
  searchBar: {
    backgroundColor: '#f8fafc',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    height: 46,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#0f172a',
    height: '100%',
    padding: 0,
  },
  clearSearchButton: {
    padding: 4,
    borderRadius: 10,
    backgroundColor: '#e2e8f0',
  },
  listHeaderWrapper: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  sectionContainer: {
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  categoryHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionTitlePlain: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  seeAllText: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: '600',
  },
  resetFilterText: {
    fontSize: 12,
    color: '#e11d48',
    fontWeight: '600',
  },
  carouselContainer: {
    paddingRight: 16,
  },
  categoryChipsContainer: {
    flexDirection: 'row',
    gap: 8,
    paddingBottom: 4,
  },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  categoryChipSelected: {
    backgroundColor: '#0f172a',
    borderColor: '#0f172a',
  },
  categoryChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  categoryChipTextSelected: {
    color: '#ffffff',
  },
  listContent: {
    paddingBottom: 24,
  },
  cardWrapper: {
    paddingHorizontal: 16,
  },
  emptyContainer: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 16,
  },
  resetButton: {
    backgroundColor: '#0f172a',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  resetButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
});

export default HomeScreen;
