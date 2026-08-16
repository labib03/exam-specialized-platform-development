import { NextRequest } from 'next/server';
import connectToDatabase from '@/lib/db';
import { User } from '@/lib/models/User';
import '@/lib/models/Destination'; // Ensure Destination model is registered for populate
import { verifyAuth } from '@/lib/auth';
import { handleOptions, jsonError, jsonSuccess } from '@/lib/response';

export async function OPTIONS() {
  return handleOptions();
}

export async function GET(req: NextRequest) {
  try {
    // 1. Verifikasi Autentikasi Pengguna
    const authPayload = verifyAuth(req);
    if (!authPayload?.userId) {
      return jsonError('UNAUTHORIZED', 'Silakan login untuk melihat daftar destinasi favorit', null, 401);
    }

    // 2. Hubungkan ke database
    await connectToDatabase();

    // 3. Ambil data user dengan relasi favorites yang ter-populate
    const user = await User.findById(authPayload.userId)
      .populate({
        path: 'favorites',
        model: 'Destination',
      })
      .lean();

    if (!user) {
      return jsonError('USER_NOT_FOUND', 'Pengguna tidak ditemukan', null, 404);
    }

    const favorites = user.favorites || [];

    return jsonSuccess(favorites, {
      count: favorites.length,
    });
  } catch (error) {
    console.error('Favorites List API Error:', error);
    return jsonError('INTERNAL_SERVER_ERROR', 'Gagal memuat daftar favorit pengguna', null, 500);
  }
}
