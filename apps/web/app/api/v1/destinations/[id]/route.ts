import { NextRequest } from 'next/server';
import mongoose from 'mongoose';
import connectToDatabase from '@/lib/db';
import { Destination } from '@/lib/models/Destination';
import { handleOptions, jsonError, jsonSuccess } from '@/lib/response';

interface RouteContext {
  params: {
    id: string;
  };
}

export async function OPTIONS() {
  return handleOptions();
}

export async function GET(req: NextRequest, context: RouteContext) {
  try {
    const { id } = context.params;

    if (!id || typeof id !== 'string') {
      return jsonError('INVALID_ID', 'ID atau slug destinasi wajib disertakan', null, 400);
    }

    // 1. Hubungkan ke database
    await connectToDatabase();

    // 2. Tentukan kriteria pencarian: valid ObjectId vs slug string
    const isObjectId = mongoose.Types.ObjectId.isValid(id) && id.length === 24;
    const query = isObjectId ? { _id: id } : { slug: id.toLowerCase().trim() };

    // 3. Ambil data destinasi sekaligus lakukan atomic increment viewCount + 1
    const destination = await Destination.findOneAndUpdate(
      query,
      { $inc: { viewCount: 1 } },
      { new: true }
    ).lean();

    if (!destination) {
      return jsonError('NOT_FOUND', 'Destinasi tidak ditemukan', null, 404);
    }

    return jsonSuccess(destination);
  } catch (error) {
    console.error('Destination Detail API Error:', error);
    return jsonError('INTERNAL_SERVER_ERROR', 'Gagal memuat detail destinasi', null, 500);
  }
}
