import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart, Compass } from 'lucide-react-native';
import { useAuthStore } from '../store/useAuthStore';
import { apiService } from '../services/api';
import { DestinationCard } from '../components/DestinationCard';
import { CATEGORIES } from '../utils/constants';

export function FavoritesScreen({ navigation }) {
  const { token, favorites, isHydrated } = useAuthStore();
  const [favoriteDestinations, setFavoriteDestinations] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadFavorites = useCallback(async () => {
    try {
      setLoading(true);
      if (token) {
        const res = await apiService.getFavorites();
        if (res.success && Array.isArray(res.data)) {
          setFavoriteDestinations(res.data);
          return;
        }
      }

      // Fallback: fetch destinations and filter by saved IDs
      if (favorites.length > 0) {
        const res = await apiService.getDestinations({ limit: 50 });
        if (res.success && Array.isArray(res.data)) {
          const matched = res.data.filter((d) => favorites.includes(d._id));
          setFavoriteDestinations(matched);
        }
      } else {
        setFavoriteDestinations([]);
      }
    } catch (error) {
      console.warn('Error loading favorites:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [token, favorites]);

  useEffect(() => {
    if (isHydrated) {
      loadFavorites();
    }
  }, [isHydrated, loadFavorites]);

  const onRefresh = () => {
    setRefreshing(true);
    loadFavorites();
  };

  // Keep only active favorites in case one was un-favorited
  const activeItems = favoriteDestinations.filter((d) => favorites.includes(d._id));

  const filteredItems =
    selectedCategory === 'Semua'
      ? activeItems
      : activeItems.filter((d) => d.category === selectedCategory);

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <View style={styles.titleRow}>
        <View>
          <Text style={styles.headerTitle}>Destinasi Favorit</Text>
          <Text style={styles.headerSubtitle}>
            {activeItems.length} destinasi tersimpan di perangkat Anda
          </Text>
        </View>
      </View>

      {activeItems.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScroll}
        >
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            const count =
              cat === 'Semua'
                ? activeItems.length
                : activeItems.filter((d) => d.category === cat).length;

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
                  {cat} ({count})
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      {loading && !refreshing ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#15803d" />
        </View>
      ) : activeItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIconCircle}>
            <Heart size={32} color="#94a3b8" />
          </View>
          <Text style={styles.emptyTitle}>Belum Ada Favorit</Text>
          <Text style={styles.emptySubtitle}>
            Simpan destinasi wisata, kuliner legendaris, atau cagar budaya dengan menekan ikon hati.
          </Text>
          <TouchableOpacity
            style={styles.exploreButton}
            onPress={() => navigation.navigate('Home')}
          >
            <Compass size={16} color="#ffffff" />
            <Text style={styles.exploreButtonText}>Eksplorasi Sekarang</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={filteredItems}
          keyExtractor={(item) => item._id}
          ListHeaderComponent={renderHeader}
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
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerContainer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0f172a',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  categoryScroll: {
    gap: 8,
    paddingBottom: 8,
  },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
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
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  emptyIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f172a',
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  exploreButton: {
    backgroundColor: '#0f172a',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  exploreButtonText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
  },
});

export default FavoritesScreen;
