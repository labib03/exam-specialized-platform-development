import React, { useState, useEffect, useRef } from 'react';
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
import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import * as Location from 'expo-location';
import { Locate, MapPin, X, Star } from 'lucide-react-native';
import { Image } from 'expo-image';
import Toast from 'react-native-toast-message';
import { apiService } from '../services/api';
import { CATEGORIES, PILLAR_COLORS } from '../utils/constants';
import { PillarBadge } from '../components/PillarBadge';

export function ExploreMapScreen({ navigation }) {
  const mapRef = useRef(null);
  const [destinations, setDestinations] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [locating, setLocating] = useState(false);

  // Default region: Pusat Kepulauan Indonesia
  const [region, setRegion] = useState({
    latitude: -2.5489,
    longitude: 118.0149,
    latitudeDelta: 15.0,
    longitudeDelta: 15.0,
  });

  useEffect(() => {
    async function fetchMapDestinations() {
      try {
        setLoading(true);
        const params = { limit: 50 };
        if (selectedCategory !== 'Semua') {
          params.category = selectedCategory;
        }
        const res = await apiService.getDestinations(params);
        if (res.success && Array.isArray(res.data)) {
          setDestinations(res.data);
        }
      } catch (error) {
        console.warn('Error fetching map destinations:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchMapDestinations();
  }, [selectedCategory]);

  const handleGetCurrentLocation = async () => {
    try {
      setLocating(true);
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Toast.show({
          type: 'info',
          text1: 'Izin Lokasi Ditolak',
          text2: 'Aktifkan izin lokasi pada pengaturan perangkat Anda.',
        });
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const userCoords = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.08,
        longitudeDelta: 0.08,
      };

      setRegion(userCoords);
      mapRef.current?.animateToRegion(userCoords, 1000);

      Toast.show({
        type: 'success',
        text1: 'Lokasi Ditemukan',
        text2: 'Peta difokuskan ke posisi Anda saat ini.',
      });
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Gagal Mendapatkan Lokasi',
        text2: error.message || 'Periksa sinyal GPS perangkat.',
      });
    } finally {
      setLocating(false);
    }
  };

  const handleMarkerPress = (dest) => {
    setSelectedDestination(dest);
    const coords = dest.location?.coordinates;
    if (coords && coords.length === 2) {
      mapRef.current?.animateToRegion(
        {
          latitude: coords[1],
          longitude: coords[0],
          latitudeDelta: 0.04,
          longitudeDelta: 0.04,
        },
        600
      );
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* Top Filter Category Bar */}
      <View style={styles.topFilterBar}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScroll}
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

      {/* Main Map View */}
      <View style={styles.mapContainer}>
        <MapView
          ref={mapRef}
          provider={PROVIDER_DEFAULT}
          style={styles.map}
          initialRegion={region}
          showsUserLocation={true}
          showsMyLocationButton={false}
          onPress={() => setSelectedDestination(null)}
        >
          {destinations.map((dest) => {
            const coords = dest.location?.coordinates;
            if (!coords || coords.length !== 2) return null;
            const pillar = PILLAR_COLORS[dest.category] || PILLAR_COLORS.Wisata;
            const isSelected = selectedDestination?._id === dest._id;

            return (
              <Marker
                key={dest._id}
                coordinate={{
                  latitude: coords[1],
                  longitude: coords[0],
                }}
                onPress={() => handleMarkerPress(dest)}
              >
                <View
                  style={[
                    styles.customMarker,
                    { backgroundColor: pillar.primary },
                    isSelected && styles.customMarkerSelected,
                  ]}
                >
                  <Text style={styles.markerText}>{dest.category.charAt(0)}</Text>
                </View>
              </Marker>
            );
          })}
        </MapView>

        {/* GPS Locate Button */}
        <TouchableOpacity
          style={styles.locateButton}
          activeOpacity={0.85}
          onPress={handleGetCurrentLocation}
          disabled={locating}
        >
          {locating ? (
            <ActivityIndicator size="small" color="#0f172a" />
          ) : (
            <Locate size={20} color="#0f172a" />
          )}
        </TouchableOpacity>

        {/* Loading Indicator */}
        {loading && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="small" color="#15803d" />
            <Text style={styles.loadingText}>Memuat Titik Peta...</Text>
          </View>
        )}

        {/* Bottom Destination Preview Card */}
        {selectedDestination && (
          <View style={styles.bottomCardContainer}>
            <View style={styles.bottomCard}>
              <Image
                source={{ uri: selectedDestination.thumbnail }}
                style={styles.bottomCardImage}
                contentFit="cover"
              />
              <View style={styles.bottomCardContent}>
                <View style={styles.cardHeaderRow}>
                  <PillarBadge category={selectedDestination.category} size="small" />
                  <TouchableOpacity
                    onPress={() => setSelectedDestination(null)}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  >
                    <X size={16} color="#64748b" />
                  </TouchableOpacity>
                </View>

                <Text numberOfLines={1} style={styles.bottomCardTitle}>
                  {selectedDestination.title}
                </Text>

                <View style={styles.bottomCardMeta}>
                  <Text numberOfLines={1} style={styles.bottomCardLocation}>
                    {selectedDestination.city}, {selectedDestination.region}
                  </Text>
                  <View style={styles.ratingBadge}>
                    <Star size={10} color="#f59e0b" fill="#f59e0b" />
                    <Text style={styles.ratingBadgeText}>
                      {selectedDestination.rating?.toFixed(1)}
                    </Text>
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.detailButton}
                  onPress={() =>
                    navigation.navigate('Detail', {
                      id: selectedDestination._id,
                      slug: selectedDestination.slug,
                    })
                  }
                >
                  <Text style={styles.detailButtonText}>Lihat Detail Lengkap</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  topFilterBar: {
    backgroundColor: '#ffffff',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    zIndex: 10,
  },
  categoryScroll: {
    paddingHorizontal: 16,
    gap: 8,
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
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  customMarker: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2.5,
    borderColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  customMarkerSelected: {
    transform: [{ scale: 1.25 }],
    borderColor: '#0f172a',
  },
  markerText: {
    color: '#ffffff',
    fontWeight: '800',
    fontSize: 13,
  },
  locateButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: '#ffffff',
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  loadingText: {
    fontSize: 11,
    color: '#475569',
    fontWeight: '600',
  },
  bottomCardContainer: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
  },
  bottomCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    flexDirection: 'row',
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  bottomCardImage: {
    width: 100,
    height: 100,
    borderRadius: 14,
    backgroundColor: '#f1f5f9',
  },
  bottomCardContent: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bottomCardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
    marginTop: 2,
  },
  bottomCardMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bottomCardLocation: {
    fontSize: 11,
    color: '#64748b',
    flex: 1,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  ratingBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0f172a',
  },
  detailButton: {
    backgroundColor: '#0f172a',
    paddingVertical: 7,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 4,
  },
  detailButtonText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '700',
  },
});

export default ExploreMapScreen;
