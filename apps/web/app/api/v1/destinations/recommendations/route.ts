import { NextRequest } from 'next/server';
import connectToDatabase from '@/lib/db';
import { Destination } from '@/lib/models/Destination';
import { User } from '@/lib/models/User';
import { verifyAuth } from '@/lib/auth';
import { handleOptions, jsonError, jsonSuccess } from '@/lib/response';

export async function OPTIONS() {
  return handleOptions();
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const limit = Math.min(Math.max(Number(searchParams.get('limit')) || 12, 1), 50);

    // 1. Hubungkan ke database
    await connectToDatabase();

    // 2. Ekstrak identitas user dari JWT jika ada (mendukung logged-in & anonymous fallback)
    const authPayload = verifyAuth(req);
    let preferredCategories: string[] = [];
    let preferredRegions: string[] = [];

    if (authPayload?.userId) {
      const user = await User.findById(authPayload.userId).lean();
      if (user?.preferences) {
        preferredCategories = user.preferences.categories || [];
        preferredRegions = (user.preferences.regions || []).map((r) => r.toLowerCase().trim());
      }
    }

    // 3. Ambil data destinasi kandidat
    const destinations = await Destination.find({}).lean();

    // 4. Hitung Weighted Multi-Factor Scoring:
    // - Kesesuaian Kategori: Bobot 0.4
    // - Kesesuaian Region/Wilayah: Bobot 0.3
    // - Nilai Rating (0 s/d 5): Bobot 0.2
    // - Popularitas View Count: Bobot 0.1
    const scoredDestinations = destinations.map((dest) => {
      // Skor Kategori (0.0 atau 1.0)
      const categoryMatch =
        preferredCategories.length > 0
          ? preferredCategories.includes(dest.category)
            ? 1.0
            : 0.0
          : 0.5; // Netral jika user belum set preferensi

      // Skor Region (0.0 atau 1.0)
      const destRegion = (dest.region || '').toLowerCase().trim();
      const destCity = (dest.city || '').toLowerCase().trim();
      const regionMatch =
        preferredRegions.length > 0
          ? preferredRegions.some((r) => destRegion.includes(r) || destCity.includes(r))
            ? 1.0
            : 0.0
          : 0.5; // Netral jika user belum set preferensi

      // Skor Rating ternormalisasi (0 s/d 1)
      const normalizedRating = Math.min(Math.max((dest.rating || 4.5) / 5.0, 0), 1);

      // Skor View Count menggunakan skala logaritmik (0 s/d 1)
      const maxExpectedViews = 50000;
      const normalizedViews = Math.min(
        Math.log10((dest.viewCount || 0) + 1) / Math.log10(maxExpectedViews),
        1.0
      );

      // Weighted Multi-Factor Formula
      const totalScore =
        0.4 * categoryMatch +
        0.3 * regionMatch +
        0.2 * normalizedRating +
        0.1 * normalizedViews;

      return {
        ...dest,
        recommendationScore: Number(totalScore.toFixed(4)),
        factors: {
          categoryMatch: Number(categoryMatch.toFixed(2)),
          regionMatch: Number(regionMatch.toFixed(2)),
          normalizedRating: Number(normalizedRating.toFixed(2)),
          normalizedViews: Number(normalizedViews.toFixed(2)),
        },
      };
    });

    // 5. Urutkan berdasarkan total score tertinggi
    scoredDestinations.sort((a, b) => b.recommendationScore - a.recommendationScore);

    const results = scoredDestinations.slice(0, limit);

    return jsonSuccess(results, {
      total: results.length,
      limit,
      personalized: preferredCategories.length > 0 || preferredRegions.length > 0,
      userPreferences: {
        categories: preferredCategories,
        regions: preferredRegions,
      },
    });
  } catch (error) {
    console.error('Recommendations API Error:', error);
    return jsonError('INTERNAL_SERVER_ERROR', 'Gagal memproses rekomendasi destinasi', null, 500);
  }
}
