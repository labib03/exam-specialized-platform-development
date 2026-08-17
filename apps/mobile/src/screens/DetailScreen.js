import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Linking,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import YoutubePlayer from 'react-native-youtube-iframe';
import {
  ArrowLeft,
  Heart,
  Star,
  MapPin,
  Navigation,
} from 'lucide-react-native';
import Toast from 'react-native-toast-message';
import { apiService } from '../services/api';
import { useAuthStore } from '../store/useAuthStore';
import { PillarBadge } from '../components/PillarBadge';
import { formatRupiah } from '../utils/constants';

export function DetailScreen({ route, navigation }) {
  const { id } = route.params;
  const insets = useSafeAreaInsets();
  const { isFavorite, toggleFavorite } = useAuthStore();
  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [playingVideo, setPlayingVideo] = useState(false);

  useEffect(() => {
    async function fetchDetail() {
      try {
        setLoading(true);
        const res = await apiService.getDestinationDetail(id);
        if (res.success && res.data) {
          setDestination(res.data);
        } else {
          Toast.show({
            type: 'error',
            text1: 'Destinasi Tidak Ditemukan',
          });
        }
      } catch (error) {
        Toast.show({
          type: 'error',
          text1: 'Gagal Memuat Detail',
          text2: error.message || 'Periksa koneksi internet Anda.',
        });
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchDetail();
    }
  }, [id]);

  if (loading) {
    return (
      <View
        style={[
          styles.loadingContainer,
          { paddingTop: insets.top, paddingBottom: insets.bottom },
        ]}
      >
        <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
        <ActivityIndicator size="large" color="#15803d" />
        <Text style={styles.loadingText}>Memuat Destinasi...</Text>
      </View>
    );
  }

  if (!destination) {
    return (
      <View
        style={[
          styles.errorContainer,
          { paddingTop: insets.top, paddingBottom: insets.bottom },
        ]}
      >
        <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
        <Text style={styles.errorText}>Destinasi tidak ditemukan.</Text>
        <TouchableOpacity
          style={styles.backButtonCenter}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonCenterText}>Kembali</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isFav = isFavorite(destination._id);

  const handleFavoritePress = async () => {
    const { isFavorite: nextState, success } = await toggleFavorite(destination._id);
    if (success) {
      Toast.show({
        type: nextState ? 'success' : 'info',
        text1: nextState ? 'Disimpan ke Favorit' : 'Dihapus dari Favorit',
        text2: destination.title,
      });
    }
  };

  const handleOpenNavigation = () => {
    const coords = destination.location?.coordinates;
    if (coords && coords.length === 2) {
      const url = `https://www.google.com/maps/dir/?api=1&destination=${coords[1]},${coords[0]}`;
      Linking.openURL(url);
    } else {
      const query = encodeURIComponent(`${destination.title} ${destination.city}`);
      Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${query}`);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent={true} backgroundColor="transparent" />

      {/* Floating Top App Bar with Exact Safe Insets */}
      <View
        style={[
          styles.topBar,
          {
            top: insets.top > 0 ? insets.top + 8 : 16,
          },
        ]}
      >
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.85}
        >
          <ArrowLeft size={20} color="#0f172a" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={handleFavoritePress}
          activeOpacity={0.85}
        >
          <Heart
            size={20}
            color={isFav ? '#e11d48' : '#0f172a'}
            fill={isFav ? '#e11d48' : 'transparent'}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 36 },
        ]}
      >
        {/* Main Photo Banner (Full Bleed behind status bar) */}
        <View style={styles.imageBannerContainer}>
          <Image
            source={{ uri: destination.thumbnail }}
            style={styles.imageBanner}
            contentFit="cover"
          />
          {/* Subtle gradient vignette at top for button readability */}
          <View style={[styles.topGradientOverlay, { height: insets.top + 60 }]} />
        </View>

        {/* Content Body */}
        <View style={styles.bodyContainer}>
          {/* Badge & Rating Row */}
          <View style={styles.headerMetaRow}>
            <PillarBadge category={destination.category} size="medium" />
            <View style={styles.ratingBadge}>
              <Star size={14} color="#f59e0b" fill="#f59e0b" />
              <Text style={styles.ratingText}>{destination.rating?.toFixed(1)} / 5.0</Text>
            </View>
          </View>

          {/* Title */}
          <Text style={styles.title}>{destination.title}</Text>

          {/* City / Location */}
          <View style={styles.locationRow}>
            <MapPin size={15} color="#64748b" />
            <Text style={styles.locationText}>
              {destination.city}, {destination.region}
            </Text>
          </View>

          {/* Price Card */}
          <View style={styles.priceCard}>
            <View>
              <Text style={styles.priceLabel}>Estimasi Biaya / Tiket</Text>
              <Text style={styles.priceValue}>
                {!destination.priceRange || destination.priceRange.max === 0
                  ? 'Bebas Tiket'
                  : destination.priceRange.min === destination.priceRange.max
                  ? formatRupiah(destination.priceRange.min)
                  : `${formatRupiah(destination.priceRange.min)} - ${formatRupiah(
                      destination.priceRange.max
                    )}`}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.routeButton}
              onPress={handleOpenNavigation}
              activeOpacity={0.85}
            >
              <Navigation size={14} color="#ffffff" />
              <Text style={styles.routeButtonText}>Rute Maps</Text>
            </TouchableOpacity>
          </View>

          {/* Article Description Narrative */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionHeading}>Deskripsi & Narasi</Text>
            <Text style={styles.articleText}>{destination.articleContent}</Text>
          </View>

          {/* Video Section */}
          {destination.video?.youtubeId && (
            <View style={styles.sectionBlock}>
              <Text style={styles.sectionHeading}>Video Dokumentasi</Text>
              <View style={styles.videoPlayerWrapper}>
                <YoutubePlayer
                  height={210}
                  play={playingVideo}
                  videoId={destination.video.youtubeId}
                  onChangeState={(state) => {
                    if (state === 'ended') setPlayingVideo(false);
                  }}
                />
              </View>
            </View>
          )}

          {/* Location Address */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionHeading}>Alamat Lengkap</Text>
            <Text style={styles.addressText}>
              {destination.location?.formattedAddress ||
                destination.location?.address ||
                `${destination.city}, ${destination.region}`}
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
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
    backgroundColor: '#ffffff',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 13,
    color: '#64748b',
    fontWeight: '600',
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#ffffff',
  },
  errorText: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 12,
  },
  backButtonCenter: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#0f172a',
  },
  backButtonCenterText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  topBar: {
    position: 'absolute',
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 90,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  scrollContent: {
    flexGrow: 1,
  },
  imageBannerContainer: {
    width: '100%',
    height: 320,
    backgroundColor: '#0f172a',
    position: 'relative',
  },
  imageBanner: {
    width: '100%',
    height: '100%',
  },
  topGradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  bodyContainer: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -28,
  },
  headerMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1e293b',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 6,
    lineHeight: 28,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 18,
  },
  locationText: {
    fontSize: 13,
    color: '#64748b',
    fontWeight: '500',
  },
  priceCard: {
    backgroundColor: '#f8fafc',
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 24,
  },
  priceLabel: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: '500',
    marginBottom: 2,
  },
  priceValue: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0f172a',
  },
  routeButton: {
    backgroundColor: '#0f172a',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  routeButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
  sectionBlock: {
    marginBottom: 24,
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 8,
  },
  articleText: {
    fontSize: 14,
    lineHeight: 24,
    color: '#334155',
  },
  videoPlayerWrapper: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#0f172a',
  },
  addressText: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 20,
  },
});

export default DetailScreen;
