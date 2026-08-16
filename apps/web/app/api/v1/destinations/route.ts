import { NextRequest } from 'next/server';
import { FilterQuery } from 'mongoose';
import connectToDatabase from '@/lib/db';
import { Destination, IDestination } from '@/lib/models/Destination';
import { DestinationQuerySchema } from '@/lib/validations';
import { handleOptions, jsonError, jsonSuccess } from '@/lib/response';

export async function OPTIONS() {
  return handleOptions();
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    // 1. Ekstrak dan validasi query params
    const rawParams = {
      category: searchParams.get('category') || undefined,
      region: searchParams.get('region') || undefined,
      search: searchParams.get('search') || undefined,
      page: searchParams.get('page') || undefined,
      limit: searchParams.get('limit') || undefined,
    };

    const parsedQuery = DestinationQuerySchema.safeParse(rawParams);
    if (!parsedQuery.success) {
      return jsonError(
        'INVALID_QUERY_PARAMS',
        'Parameter query tidak valid',
        parsedQuery.error.flatten().fieldErrors,
        422
      );
    }

    const { category, region, search, page, limit } = parsedQuery.data;

    // 2. Hubungkan ke database
    await connectToDatabase();

    // 3. Bangun filter MongoDB query
    const filter: FilterQuery<IDestination> = {};

    if (category) {
      filter.category = category;
    }

    if (region) {
      filter.region = { $regex: new RegExp(region, 'i') };
    }

    if (search) {
      const searchRegex = new RegExp(search, 'i');
      filter.$or = [
        { title: { $regex: searchRegex } },
        { tags: { $in: [searchRegex] } },
        { city: { $regex: searchRegex } },
        { subCategory: { $regex: searchRegex } },
      ];
    }

    // 4. Hitung pagination & query
    const skip = (page - 1) * limit;
    const [total, destinations] = await Promise.all([
      Destination.countDocuments(filter),
      Destination.find(filter)
        .sort({ rating: -1, viewCount: -1, createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
    ]);

    const totalPages = Math.ceil(total / limit) || 1;

    return jsonSuccess(destinations, {
      page,
      limit,
      total,
      totalPages,
    });
  } catch (error) {
    console.error('Destinations List API Error:', error);
    return jsonError('INTERNAL_SERVER_ERROR', 'Gagal memuat daftar destinasi', null, 500);
  }
}
