import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PILLAR_COLORS } from '../utils/constants';

export function PillarBadge({ category, size = 'small' }) {
  const pillar = PILLAR_COLORS[category] || PILLAR_COLORS.Wisata;
  const isSmall = size === 'small';

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: pillar.bg, borderColor: pillar.border },
        isSmall ? styles.badgeSmall : styles.badgeMedium,
      ]}
    >
      <View style={[styles.dot, { backgroundColor: pillar.dot }]} />
      <Text style={[styles.text, { color: pillar.text }, isSmall && styles.textSmall]}>
        {category}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  badgeSmall: {
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeMedium: {
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 5,
  },
  text: {
    fontWeight: '700',
    fontSize: 12,
  },
  textSmall: {
    fontSize: 10,
  },
});

export default PillarBadge;
