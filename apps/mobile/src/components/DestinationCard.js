import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { Heart, Star, MapPin } from 'lucide-react-native';
import Toast from 'react-native-toast-message';
import { useAuthStore } from '../store/useAuthStore';
import { PillarBadge } from './PillarBadge';
import { formatRupiah } from '../utils/constants';

export function DestinationCard({ destination, onPress, layout = 'vertical' }) {
  const { isFavorite, toggleFavorite } = useAuthStore();
  const destId = destination._id;
  const isFav = isFavorite(destId);

  const handleFavoritePress = async (e) => {
    e?.stopPropagation?.();
    const { isFavorite: nextState, success } = await toggleFavorite(destId);
    if (success) {
      Toast.show({
        type: nextState ? 'success' : 'info',
        text1: nextState ? 'Disimpan ke Favorit' : 'Dihapus dari Favorit',
        text2: destination.title,
        position: 'top',
        visibilityTime: 2000,
      });
    }
  };

  const formattedPrice = () => {
    if (!destination.priceRange || destination.priceRange.max === 0) {
      return 'Bebas Tiket';
    }
    if (destination.priceRange.min === destination.priceRange.max) {
      return formatRupiah(destination.priceRange.min);
    }
    return `${formatRupiah(destination.priceRange.min)} - ${formatRupiah(destination.priceRange.max)}`;
  };

  if (layout === 'horizontal') {
    return (
      <TouchableOpacity
        activeOpacity={0.88}
        onPress={onPress}
        style={styles.cardHorizontal}
      >
        <Image
          source={{ uri: destination.thumbnail }}
          style={styles.imageHorizontal}
          contentFit="cover"
          transition={300}
        />
        <View style={styles.contentHorizontal}>
          <View style={styles.headerRow}>
            <PillarBadge category={destination.category} size="small" />
            <TouchableOpacity
              onPress={handleFavoritePress}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Heart
                size={16}
                color={isFav ? '#e11d48' : '#94a3b8'}
                fill={isFav ? '#e11d48' : 'transparent'}
              />
            </TouchableOpacity>
          </View>

          <Text numberOfLines={1} style={styles.title}>
            {destination.title}
          </Text>

          <View style={styles.metaRow}>
            <View style={styles.locationContainer}>
              <MapPin size={12} color="#64748b" />
              <Text numberOfLines={1} style={styles.locationText}>
                {destination.city}
              </Text>
            </View>
            <View style={styles.ratingContainer}>
              <Star size={12} color="#f59e0b" fill="#f59e0b" />
              <Text style={styles.ratingText}>{destination.rating?.toFixed(1)}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={onPress}
      style={styles.cardVertical}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: destination.thumbnail }}
          style={styles.imageVertical}
          contentFit="cover"
          transition={300}
        />
        <View style={styles.badgeOverlay}>
          <PillarBadge category={destination.category} size="small" />
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handleFavoritePress}
          style={styles.favoriteButton}
        >
          <Heart
            size={16}
            color={isFav ? '#e11d48' : '#334155'}
            fill={isFav ? '#e11d48' : 'transparent'}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.contentVertical}>
        <View style={styles.metaRow}>
          <View style={styles.locationContainer}>
            <MapPin size={12} color="#64748b" />
            <Text numberOfLines={1} style={styles.locationText}>
              {destination.city}, {destination.region}
            </Text>
          </View>
          <View style={styles.ratingContainer}>
            <Star size={12} color="#f59e0b" fill="#f59e0b" />
            <Text style={styles.ratingText}>{destination.rating?.toFixed(1)}</Text>
          </View>
        </View>

        <Text numberOfLines={1} style={styles.title}>
          {destination.title}
        </Text>

        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Estimasi</Text>
          <Text numberOfLines={1} style={styles.priceValue}>
            {formattedPrice()}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardVertical: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 180,
    backgroundColor: '#f1f5f9',
  },
  imageVertical: {
    width: '100%',
    height: '100%',
  },
  badgeOverlay: {
    position: 'absolute',
    top: 12,
    left: 12,
  },
  favoriteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  contentVertical: {
    padding: 14,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    flex: 1,
  },
  locationText: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: '500',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1e293b',
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#f8fafc',
  },
  priceLabel: {
    fontSize: 11,
    color: '#94a3b8',
  },
  priceValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0f172a',
  },
  // Horizontal layout for carousel / compact lists
  cardHorizontal: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    overflow: 'hidden',
    width: 240,
    marginRight: 14,
  },
  imageHorizontal: {
    width: '100%',
    height: 120,
    backgroundColor: '#f1f5f9',
  },
  contentHorizontal: {
    padding: 10,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
});

export default DestinationCard;
