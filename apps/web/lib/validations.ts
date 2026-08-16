import { z } from 'zod';
import { DESTINATION_CATEGORIES, USER_CATEGORIES } from './constants';

// Helper for validating MongoDB ObjectId (24 hex characters)
export const objectIdSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{24}$/, 'ID harus berupa 24 karakter heksadesimal MongoDB ObjectId yang valid');

// 1. Auth Schemas
export const RegisterSchema = z.object({
  name: z
    .string({ required_error: 'Nama wajib diisi' })
    .min(2, 'Nama minimal 2 karakter')
    .max(100, 'Nama maksimal 100 karakter')
    .trim(),
  email: z
    .string({ required_error: 'Email wajib diisi' })
    .email('Format email tidak valid')
    .toLowerCase()
    .trim(),
  password: z
    .string({ required_error: 'Password wajib diisi' })
    .min(6, 'Password minimal 6 karakter')
    .max(100, 'Password maksimal 100 karakter'),
  preferences: z
    .object({
      categories: z
        .array(z.enum(USER_CATEGORIES, { errorMap: () => ({ message: 'Kategori tidak valid' }) }))
        .optional()
        .default([]),
      regions: z.array(z.string().trim()).optional().default([]),
    })
    .optional()
    .default({ categories: [], regions: [] }),
});

export type RegisterInput = z.infer<typeof RegisterSchema>;

export const LoginSchema = z.object({
  email: z
    .string({ required_error: 'Email wajib diisi' })
    .email('Format email tidak valid')
    .toLowerCase()
    .trim(),
  password: z
    .string({ required_error: 'Password wajib diisi' })
    .min(1, 'Password wajib diisi'),
});

export type LoginInput = z.infer<typeof LoginSchema>;

// 2. Favorites Schemas
export const ToggleFavoriteSchema = z.object({
  destinationId: objectIdSchema,
});

export type ToggleFavoriteInput = z.infer<typeof ToggleFavoriteSchema>;

// 3. Destination Query Schemas
export const DestinationQuerySchema = z.object({
  category: z.enum(DESTINATION_CATEGORIES).optional(),
  region: z.string().trim().optional(),
  search: z.string().trim().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
});

export type DestinationQueryInput = z.infer<typeof DestinationQuerySchema>;

// 4. Nearby Destinations Query Schema
export const NearbyQuerySchema = z.object({
  longitude: z.coerce
    .number({ required_error: 'Longitude wajib diisi' })
    .min(-180, 'Longitude minimum -180')
    .max(180, 'Longitude maksimum 180'),
  latitude: z.coerce
    .number({ required_error: 'Latitude wajib diisi' })
    .min(-90, 'Latitude minimum -90')
    .max(90, 'Latitude maksimum 90'),
  maxDistance: z.coerce
    .number()
    .min(100, 'Jarak minimum 100 meter')
    .max(500000, 'Jarak maksimum 500.000 meter (500 km)')
    .default(50000), // Default 50km
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export type NearbyQueryInput = z.infer<typeof NearbyQuerySchema>;
