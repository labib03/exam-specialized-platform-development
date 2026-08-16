export const USER_CATEGORIES = [
  'Wisata',
  'Kuliner',
  'Penginapan',
  'Budaya',
] as const;

export type UserCategory = (typeof USER_CATEGORIES)[number];

export const DESTINATION_CATEGORIES = [
  'Wisata',
  'Kuliner',
  'Penginapan',
  'Budaya',
] as const;

export type DestinationCategory = (typeof DESTINATION_CATEGORIES)[number];
