import { NextRequest } from 'next/server';
import connectToDatabase from '@/lib/db';
import { Destination } from '@/lib/models/Destination';
import { NearbyQuerySchema } from '@/lib/validations';
import { handleOptions, jsonError, jsonSuccess } from '@/lib/response';

export async function OPTIONS() {
  return handleOptions();
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    // 1. Ekstrak dan validasi parameter geolokasi
    const rawParams = {
      longitude: searchParams.get('longitude') || searchParams.get('lng'),
      latitude: searchParams.get('latitude') || searchParams.get('lat'),
      maxDistance: searchParams.get('maxDistance') || undefined,
      limit: searchParams.get('limit') || undefined,
    };

    const parsedQuery = NearbyQuerySchema.safeParse(rawParams);
    if (!parsedQuery.success) {
      return jsonError(
        'INVALID_GEOLOCATION_PARAMS',
        'Parameter koordinat geolokasi tidak valid atau tidak lengkap',
        parsedQuery.error.flatten().fieldErrors,
        422
      );
    }

    const { longitude, latitude, maxDistance, limit } = parsedQuery.data;

    // 2. Hubungkan ke Database
    await connectToDatabase();

    // 3. Query Geospatial $near berbasis format GeoJSON Point [Longitude, Latitude]
    const destinations = await Destination.find({
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [longitude, latitude],
          },
          $maxDistance: maxDistance,
        },
      },
    })
      .limit(limit)
      .lean();

    return jsonSuccess(destinations, {
      count: destinations.length,
      center: { longitude, latitude },
      maxDistanceMeters: maxDistance,
    });
  } catch (error) {
    console.error('Nearby Destinations API Error:', error);
    return jsonError('INTERNAL_SERVER_ERROR', 'Gagal memproses pencarian destinasi terdekat', null, 500);
  }
}
